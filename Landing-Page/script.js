/* =========================================================
   FocusFlow – script.js
   Vanilla JS: nav, scroll reveal, timer demo, pricing toggle,
   FAQ accordion, modal, and form validation.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Navbar: shadow on scroll + mobile menu ---------- */
  const navbar = $("#navbar");
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");

  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMenu = () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const open = hamburger.classList.toggle("open");
    navLinks.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  // Close the mobile menu after choosing a link
  $$("a", navLinks).forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- Highlight active nav link while scrolling ---------- */
  const sectionLinks = $$('.nav-links a[href^="#"]');
  const sections = sectionLinks
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          sectionLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* ---------- Scroll reveal animations ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  // Animate the mini bar chart in the hero when it appears
  const bars = $(".bars");
  if (bars) revealObserver.observe(bars);

  /* ---------- Focus timer demo (hero card) ---------- */
  const TOTAL = 25 * 60;
  const CIRC = 2 * Math.PI * 54; // matches r=54 in the SVG
  const ring = $("#ringFg");
  const display = $("#timerDisplay");
  const label = $("#timerLabel");
  const timerBtn = $("#timerBtn");
  let remaining = TOTAL;
  let interval = null;

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const paintTimer = () => {
    display.textContent = fmt(remaining);
    ring.style.strokeDashoffset = CIRC * (1 - remaining / TOTAL);
  };
  ring.style.strokeDasharray = CIRC;
  paintTimer();

  const stopTimer = () => {
    clearInterval(interval);
    interval = null;
  };

  timerBtn.addEventListener("click", () => {
    if (interval) {
      stopTimer();
      timerBtn.textContent = "Resume session";
      label.textContent = "Paused";
      return;
    }
    if (remaining === 0) remaining = TOTAL;
    timerBtn.textContent = "Pause session";
    label.textContent = "Stay focused…";
    interval = setInterval(() => {
      remaining -= 1;
      paintTimer();
      if (remaining <= 0) {
        stopTimer();
        label.textContent = "Session complete! 🎉";
        timerBtn.textContent = "Start another";
      }
    }, 1000);
  });

  /* ---------- Pricing: monthly / yearly toggle ---------- */
  const billingSwitch = $("#billingSwitch");
  const lblMonthly = $("#lblMonthly");
  const lblYearly = $("#lblYearly");
  const amounts = $$(".amount[data-monthly]");

  const setBilling = (yearly) => {
    billingSwitch.setAttribute("aria-checked", String(yearly));
    lblMonthly.classList.toggle("active", !yearly);
    lblYearly.classList.toggle("active", yearly);
    amounts.forEach((el) => {
      el.classList.add("swap");
      setTimeout(() => {
        el.textContent = `$${yearly ? el.dataset.yearly : el.dataset.monthly}`;
        el.classList.remove("swap");
      }, 180);
    });
  };

  billingSwitch.addEventListener("click", () =>
    setBilling(billingSwitch.getAttribute("aria-checked") !== "true")
  );
  lblMonthly.addEventListener("click", () => setBilling(false));
  lblYearly.addEventListener("click", () => setBilling(true));

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach((item) => {
    const btn = $(".faq-q", item);
    const panel = $(".faq-a", item);

    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      // Close the others so only one is open at a time
      $$(".faq-item.open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          $(".faq-q", other).setAttribute("aria-expanded", "false");
          $(".faq-a", other).style.maxHeight = null;
        }
      });

      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      panel.style.maxHeight = willOpen ? panel.scrollHeight + "px" : null;
    });
  });

  /* ---------- Form validation helpers ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setError = (field, message) => {
    const wrapper = field.closest(".field");
    const err = $(".error", wrapper);
    wrapper.classList.toggle("invalid", Boolean(message));
    err.textContent = message || "";
    field.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validateField = (field) => {
    const value = field.value.trim();
    let message = "";

    if (field.required && !value) {
      message = field.tagName === "SELECT" ? "Please choose an option." : "This field is required.";
    } else if (field.type === "email" && !EMAIL_RE.test(value)) {
      message = "Please enter a valid email address.";
    } else if (field.name === "name" && value.length < 2) {
      message = "Name must be at least 2 characters.";
    } else if (field.name === "message" && value.length < 10) {
      message = "Message must be at least 10 characters.";
    }

    setError(field, message);
    return !message;
  };

  const attachValidation = (form) => {
    const fields = $$("input, select, textarea", form);
    fields.forEach((f) => {
      f.addEventListener("blur", () => validateField(f));
      f.addEventListener("input", () => {
        if (f.closest(".field").classList.contains("invalid")) validateField(f);
      });
    });
    return fields;
  };

  const handleForm = (form, onSuccess) => {
    const fields = attachValidation(form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = fields.map(validateField); // validate all so every error shows
      if (results.every(Boolean)) {
        onSuccess();
        form.reset();
      } else {
        const firstBad = fields.find((f) => f.closest(".field").classList.contains("invalid"));
        if (firstBad) firstBad.focus();
      }
    });
  };

  /* ---------- Contact / demo form ---------- */
  const contactForm = $("#contactForm");
  const contactSuccess = $("#contactSuccess");

  handleForm(contactForm, () => {
    contactForm.hidden = true;
    contactSuccess.hidden = false;
  });

  $("#contactReset").addEventListener("click", () => {
    contactSuccess.hidden = true;
    contactForm.hidden = false;
    $("#cName").focus();
  });

  /* ---------- Sign-up modal ---------- */
  const modal = $("#signupModal");
  const signupForm = $("#signupForm");
  const signupWrap = $("#signupFormWrap");
  const signupSuccess = $("#signupSuccess");
  let lastFocused = null;

  const openModal = () => {
    lastFocused = document.activeElement;
    closeMenu();
    signupWrap.hidden = false;
    signupSuccess.hidden = true;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(() => $("#sName").focus(), 250);
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  };

  $$("[data-open-signup]").forEach((b) => b.addEventListener("click", openModal));
  $$("[data-close-signup]").forEach((b) => b.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  handleForm(signupForm, () => {
    signupWrap.hidden = true;
    signupSuccess.hidden = false;
  });
});