# GameVerse

A responsive React and Tailwind CSS web application for discovering, searching, and bookmarking games, complete with persistent user profiles and theme customization.

## Core Features

- **Game Discovery & Real-Time Search:** Browse the full game catalog on the home page and filter titles dynamically via the search bar.
- **Game Details View:** View expanded information for any game—including cover art, genre, description, and an external link to its official website—using dynamic routing (`/games/:id`).
- **Favorites Management:** Save or remove games from your personal favorites list, persisted automatically across sessions in `localStorage`.
- **Gamer Profile:** Create and update a personalized gamer profile (name, email, favorite genre across Action, Party, Puzzle, Simulation, Shooting, and Sports, plus a custom bio) stored locally via a custom `useLocalStorage` hook.
- **Fallback Image Handling:** Automatically swaps broken game cover URLs with a local fallback image (`/onErrorImg.jpg`) using `onError` handlers.
- **404 Error Page:** Dedicated `NotFound` route with quick navigation back to the home catalog.

## Additional & Enhanced Features

- **Dark Mode & Light Mode Toggle:**
  - Built directly into the `Navbar` with a one-click **Dark mode / Light mode** button.
  - Toggles the `.dark` class on the root `<html>` element and persists the user's selected theme in `localStorage` under the `'theme'` key via `useLocalStorage`.
  - Applies responsive `dark:` Tailwind utility styles across all pages and components (`Navbar`, `Home`, `GameCard`, `GameDetails`, `Favorites`, `Profile`, and `Footer`).
- **Interactive Heart Icon on Favorites Button:**
  - Uses `lucide-react`'s `<Heart />` icon inside `GameCard` instead of a plain text button.
  - Dynamically fills with orange (`fill-orange-500 text-orange-500`) when a game is favorited and reverts to a clean gray outline when un-favorited.
- **Live Favorites Counter Badge in Navbar:**
  - Displays a floating circular orange badge (`bg-orange-500`) positioned at the top-right corner of the **Favorites** link in `Navbar`.
  - Updates automatically as games are added or removed and hides cleanly when `favoriteCount` is `0`.

## Tech Stack

- **Frontend:** React (Hooks, Custom `useLocalStorage` Hook)
- **Routing:** React Router (`react-router-dom`)
- **Styling:** Tailwind CSS (Class-based Dark Mode)
- **Icons:** Lucide React (`lucide-react`)
- **Build Tool:** Vite

## Project Structure

```text
src/
├── components/
│   ├── Footer.jsx        # Application footer
│   ├── GameCard.jsx      # Game card with fallback image, details link, and Heart favorite toggle
│   ├── Layout.jsx        # Shared layout wrapper (Navbar, Outlet, Footer)
│   └── Navbar.jsx        # Navigation bar with active route highlights, favorites badge, and theme toggle
├── data/
│   └── games.js          # Static game catalog dataset
├── hooks/
│   └── useLocalStorage.js # Custom hook for JSON-serialized localStorage state persistence
└── pages/
    ├── Favourites.jsx    # Saved favorites grid view
    ├── GameDetails.jsx   # Individual game detail page (/games/:id)
    ├── Home.jsx          # Main game catalog with search filtering
    ├── NotFound.jsx      # 404 fallback page
    └── Profile.jsx       # Gamer profile creation and edit form