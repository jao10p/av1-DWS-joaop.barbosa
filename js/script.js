const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const errorMessage = document.querySelector('#error-message');

let tasks = [];

function validateTask(text) {
    if (text.trim() === "") {
        return false;
    }
    return true;
}

function renderTasks() {
    taskList.textContent = "";

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task;
        taskList.appendChild(li);
    });
}

function displayError(show) {
    if (show) {
        errorMessage.textContent = "A tarefa não pode estar vazia!";
        errorMessage.classList.remove('error-hidden');
    } else {
        errorMessage.classList.add('error-hidden');
    }
}

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const taskText = taskInput.value;

    if (validateTask(taskText)) {
        tasks.push(taskText.trim());
        taskInput.value = "";
        displayError(false);
        renderTasks();
    } else {
        displayError(true);
    }
});
