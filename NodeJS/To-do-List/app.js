import readline from 'readline-sync'
import chalk from 'chalk'

import { getAllTasks, addTask, deleteTask, markComplete, updateTask,getPendingTasks , getCompletedTasks} from './controllers/todolist.controller.js'


async function app() {
    
    while (true) {

        console.log(chalk.bgWhiteBright(chalk.black('\n===Todo list app===')))
        console.log('\n1. Get all tasks')
        console.log('2. Add new task')
        console.log('3. Mark completed')
        console.log('4. Update Task')
        console.log('5. Delete Task')
        console.log('6. Pending Tasks')
        console.log('7. Completed Tasks')
        console.log('0. Exit')
        const choice = readline.questionInt("\nEnter your choice: ")

        switch (choice) {
            case 1:
                await getAllTasks()
                break;
        
            case 2:
                await addTask()
                break;
        
            case 3:
                await markComplete()
                break;

            case 4:
                await updateTask()
                break;

            case 5:
                await deleteTask()
                break;
            case 6:
                await getPendingTasks()
                break;
            case 7:
                await getCompletedTasks()
                break;
        
            case 0:
                console.log(chalk.redBright('\nExiting...\n'))
                return;
        
            default:
                console.log(chalk.redBright('Invalid choice!\n'))
                break;
        }
    }
}

app()