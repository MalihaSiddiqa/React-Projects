import readline from 'readline-sync'
import chalk from 'chalk'
import fs from 'fs/promises'

const db = './db/todolist.json'

async function readTasks() {
    const data = await fs.readFile(db, 'utf-8')
    const tasks = JSON.parse(data)
}

async function saveTasks(){
    await fs.writeFile(db, JSON.stringify(tasks, null, 4))
}
export async function getAllTasks() {
    const tasks= await readTasks()
    console.log(tasks)
    return tasks
}

export async function addTask() {
    const newTask = {
        id: Date.now(),
        title: readline.question('Please enter the task: '),
        deadline: readline.question('Please enter the deadline: '),
        completed: false
    }

    const tasks = await readTasks()
    tasks.push(newTask)
    await saveTasks(tasks)
    console.log(chalk.greenBright('Task added successfully!'))
}

export async function deleteTask() {
    let tasks = await readTasks()
    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is already empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }
    tasks = tasks.filter(task => task.id != id)
    
    await saveTasks(tasks)
    console.log(chalk.green('Task deleted successfully!'))
}

export async function markComplete() {
    let tasks = await readTasks()

    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }

    tasks[taskIndex].completed = true

    await saveTasks(tasks)

    console.log(chalk.green('Task marked as completed!'))    
}

export async function updateTask() {
    let tasks = await readTasks()

    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }
    if(tasks[taskIndex].completed == true) {
        console.log(chalk.red('Only incomplete tasks can be updated!'))
        return
    }
    
    tasks[taskIndex].title = readline.question('Enter the task name: ')
    tasks[taskIndex].deadline = readline.question('Enter the deadline: ')


    await saveTasks(tasks)

    console.log(chalk.green('Task updated successfully!'))   
}

export async function getPendingTasks() {
    const tasks = await readTasks()
    const pendingTasks=tasks.filter(tsk => tsk.completed == false)
    console.log(chalk.bgWhiteBright(chalk.black(`\n=== You have ${pendingTasks.length} pending tasks ===`)))
     console.log(pendingTasks)
}

export async function getCompletedTasks() {
    const tasks = await readTasks()
    const completedTasks=tasks.filter(tsk => tsk.completed == true)
    console.log(chalk.bgWhiteBright(chalk.black(`\n=== You have completed ${completedTasks.length} tasks ===`)))
     console.log(completedTasks)
}