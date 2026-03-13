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

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task;

        const editBtn = document.createElement('button');
        editBtn.textContent = "Editar";

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Excluir";

        
        editBtn.addEventListener('click', () => {
            const newTask = prompt("Editar tarefa:", task);

            if (validateTask(newTask)) {
                tasks[index] = newTask.trim();
                renderTasks();
            }
        });

        
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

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