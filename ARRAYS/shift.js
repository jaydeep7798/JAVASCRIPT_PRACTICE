let tasks = ['Task 1', 'Task 2', 'Task 3'];
let completedTasks = [];

while (tasks.length > 0) {
    completedTasks.push(tasks.shift());
}

console.log(completedTasks); // Output: ['Task 1', 'Task 2', 'Task 3']

//=================================================================

let task = ['Task 1', 'Task 2', 'Task 3'];
let completedTask = [];

while (task.length > 0) {
    completedTask.push(task.pop());
}

console.log(completedTask); // Output: ['Task 3', 'Task 2', 'Task 1']

//=====================================================================

