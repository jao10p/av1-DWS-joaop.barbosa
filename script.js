const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const listaUl = document.querySelector('#todo-list');
const msgErro = document.querySelector('#error-message');

const tarefas = [];

function render() {
    listaUl.innerHTML = '';

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        
        const span = document.createElement('span');
        span.textContent = tarefa;
        li.appendChild(span);

        const btnDeletar = document.createElement('button');
        btnDeletar.textContent = 'Remover';
        btnDeletar.classList.add('btn-delete');
        btnDeletar.addEventListener('click', () => {
            tarefas.splice(index, 1);
            render();
        });
        li.appendChild(btnDeletar);

        listaUl.appendChild(li);
    });
}

function validarTarefa(texto) {
    if (texto.trim() === '') {
        msgErro.textContent = "A tarefa não pode estar vazia!";
        msgErro.classList.remove('hidden');
        return false;
    }
    
    msgErro.textContent = "";
    msgErro.classList.add('hidden');
    return true;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const valorInput = input.value;

    if (validarTarefa(valorInput)) {
        tarefas.push(valorInput.trim());
        input.value = '';
        input.focus();
        render();
    }
});
