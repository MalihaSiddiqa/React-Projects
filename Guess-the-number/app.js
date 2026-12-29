import readline from 'readline-sync'
import chalk from 'chalk'
import fs from 'fs/promises'

const db='./scoreBoard.json'
const data=await fs.readFile(db,'utf-8')
const users=JSON.parse(data)

function validateGuess(num) {
    if ( num >=1 && num<=100 ){
        return true
    }
    else 
    {
        return false
    }
}

async function app () {
    const attemptsAllowed = 10
    let attemptsCount = 1 
    console.log('======GUESS THE NUMBER======\n')
    const name = readline.question('Enter your name: ')
    console.log(`\nHi ${name}, lets start the game!\n`)
    console.log('- I have picked a secret number between 1 and 100.')
    console.log(`You have to guess it in ${attemptsAllowed} attempts\n`)
    const originalNumber = Math.floor(Math.random()*100+1)

    let guess = readline.questionInt(`Please enter your guess (${attemptsCount} of ${attemptsAllowed}): `)
    if(!validateGuess(guess)){
        console.log(chalk.red('Invalid number, please enter a number bn 1 and 100'))
        attemptsCount--
    }
    
    while(!(guess == originalNumber)) {
        
        if(guess<originalNumber){
            console.log('higher')
        } else {
            console.log('lower')
        }
        attemptsCount++
        guess = readline.questionInt(`Re-try: You have (${attemptsCount} out of ${attemptsAllowed}) attempts left : `)
        if(!validateGuess(guess)){
            console.log(chalk.red('Invalid number, please enter a number bn 1 and 100'))
            attemptsCount--
        }
        
        if(attemptsCount >= attemptsAllowed) {
            break
        }
    }
    const score = guess === originalNumber ? (attemptsAllowed - attemptsCount)+1 : 0;
    if(guess == originalNumber) {
        console.log(chalk.greenBright(`\nCongratulations ${name}, you win!\n`))
        const user={
        name:name,
        attemptsAllowed:attemptsAllowed,
        attemptsTaken:attemptsCount,
        Score:`${score}/${attemptsAllowed}`
        }
        users.push(user)
        await fs.writeFile(db,JSON.stringify(users,null,4))


    } else {
        console.log(chalk.redBright(`\nSorry, you lost the game`))
        console.log(`Original number is ${originalNumber}\n`)
    }
    console.log(chalk.greenBright(`\nScore : ${score}/${attemptsAllowed}`))
    console.log(users)
    const restartGame = readline.question('Do you want to restart the game (y/n): ')
    if(restartGame.toLocaleLowerCase() == 'y' || restartGame.toLocaleLowerCase() == 'yes') {
        app()
    } else {
        return
    }
     
}

app()



/**
 * 
 * - when the game starts, user has to enter their name: ex - omer
 * - then a random number (between 1-100) is created by the game which is not visible to the user
 * 
 * - user is asked to enter a number bn 1 and 100
 * - user enters a number bn 1 and 100, and gets one of the following response
 *     higher, lower, you win, you lose
 * 
 * higher - if the original number is higher than what the user has guessed, the games says higher
 * lower - if the original number is lower than what the user has guessed, the games says lower
 * you win - if the orignal and the users input are equal, then the user wins the game
 * you lose - if the user takes more than 10 tries to guess, they will lose
 * 
 * 
 * assignment:
 * - save the names and number of tries of each winner, and display it in the score board
 * - create a leaderboard.json / scoreboard.json, with all the scores, saved by username
 * - scoreboard should be displayed at the end of each game
 *
 */