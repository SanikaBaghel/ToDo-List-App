const input = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskButton');
const list = document.getElementById('taskList');


const saved = localStorage.getItem('task');
let tasks = [];

if (saved) {
    try {
        tasks = JSON.parse(saved);
    } catch {
        tasks = [];
    }
}


function saveTodo() {
    localStorage.setItem('task', JSON.stringify(tasks));
}

function createTODONode(task, index) {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!task.completed;
    checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked;
        saveTodo();
        render();
    });

    const textspan = document.createElement('span');
    textspan.textContent = task.text;
    textspan.style.marginLeft = '10px';
    if (task.completed) {
        textspan.style.textDecoration = 'line-through';
    }

    textspan.addEventListener('dblclick', () => {
        const newText = prompt("Edit task:", task.text);
        if (newText !== null) {
            task.text = newText.trim();
            saveTodo();
            render();
        }
    });

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.style.marginLeft = '10px';
    deleteButton.addEventListener('click', () => {
        tasks.splice(index, 1);
        saveTodo();
        render();
    });

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(deleteButton);
    return li;
}

function render() {
    list.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = createTODONode(task, index);
        if (li) {
            list.appendChild(li);
        }
    });
}

function addTOdo() {
    const text = input.value.trim();
    if (text !== '') {
        const task = {
            text: text,
            completed: false
        };
        tasks.push(task);
        saveTodo();
        render();
        input.value = '';
    }
}

addButton.addEventListener('click', addTOdo);
render();