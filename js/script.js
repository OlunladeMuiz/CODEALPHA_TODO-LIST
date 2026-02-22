// To-Do List Data Model

// Task structure: { id: string, text: string, completed: boolean }
let tasks = [];

// LocalStorage persistence helpers
const STORAGE_KEY = 'todo-tasks';
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function loadTasks() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        try {
            tasks = JSON.parse(data);
        } catch {
            tasks = [];
        }
    } else {
        tasks = [];
    }
}

// --- Utility ---
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// --- State Manipulation ---
function addTask(text) {
    const task = {
        id: generateId(),
        text,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    return task;
}

function updateTask(id, newText) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.text = newText;
        saveTasks();
        return true;
    }
    return false;
}

function deleteTask(id) {
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
        tasks.splice(index, 1);
        saveTasks();
        return true;
    }
    return false;
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        return true;
    }
    return false;
}

// --- DOM References ---
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// --- Rendering ---
function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach(task => {
        todoList.appendChild(createTaskElement(task));
    });
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.setAttribute('data-id', task.id);
    if (task.completed) li.classList.add('completed');

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Mark task as completed');
    checkbox.className = 'task-checkbox';

    // Task text
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', 'Edit task');

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', 'Delete task');

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    return li;
}

// --- Event Handling ---
todoForm.addEventListener('submit', handleAddTask);

function handleAddTask(e) {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) {
        todoInput.focus();
        return;
    }
    addTask(text);
    todoInput.value = '';
    renderTasks();
}

todoList.addEventListener('change', handleToggleTask);

function handleToggleTask(e) {
    if (e.target && e.target.matches('input[type=\"checkbox\"].task-checkbox')) {
        const li = e.target.closest('li[data-id]');
        if (li) {
            const id = li.getAttribute('data-id');
            toggleTask(id);
            renderTasks();
        }
    }
}

todoList.addEventListener('click', handleTaskActions);

function handleTaskActions(e) {
    const li = e.target.closest('li[data-id]');
    if (!li) return;
    const id = li.getAttribute('data-id');

    if (e.target.classList.contains('delete-btn')) {
        deleteTask(id);
        renderTasks();
        return;
    }

    if (e.target.classList.contains('edit-btn')) {
        startEditTask(li, id);
    }
}

function startEditTask(li, id) {
    const span = li.querySelector('.task-text');
    const oldText = span.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = oldText;
    input.className = 'edit-input';
    input.setAttribute('aria-label', 'Edit task text');

    li.replaceChild(input, span);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);

    function saveEdit() {
        const newText = input.value.trim();
        if (newText && newText !== oldText) {
            updateTask(id, newText);
        }
        renderTasks();
    }

    input.addEventListener('blur', saveEdit);
    input.addEventListener('keydown', function(ev) {
        if (ev.key === 'Enter') {
            input.blur();
        }
        if (ev.key === 'Escape') {
            renderTasks();
        }
    });
}

// --- App Initialization ---
loadTasks();
renderTasks();