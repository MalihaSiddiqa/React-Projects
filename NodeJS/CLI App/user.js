import readline from 'readline';

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
const user={};
rl.question("What is your name? ",(name)=>{
    user.name=name;
    rl.question("What is your age? ",(age)=>{
        user.age=age;
        rl.question("what is your city? ",(city)=>{
            user.city=city;
rl.close();
        });
    });

});
rl.on('close',()=>{
    console.log(" ");
    console.log("User Profile Summary : ");
    console.log(" ")
    console.log("Name : " +user.name);
console.log("Age : " +user.age);
console.log("City : " +user.city);
    process.exit(0);
});