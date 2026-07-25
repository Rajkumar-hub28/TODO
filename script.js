const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load tasks from localStorage on startup
let savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    savedTasks.forEach((task, index) => {
        const li = document.createElement('li');
        
        // Task text element
        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;
        if (task.completed) textSpan.classList.add('completed');
        
        // Toggle complete state on click
        textSpan.addEventListener('click', () => {
            savedTasks[index].completed = !savedTasks[index].completed;
            updateLocalStorage();
        });

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'X';
        delBtn.classList.add('delete-btn');
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevents completing the item when clicking delete
            savedTasks.splice(index, 1);
            updateLocalStorage();
        });

        li.appendChild(textSpan);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function updateLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(savedTasks));
    renderTasks();
}

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
        savedTasks.push({ text, completed: false });
        taskInput.value = '';
        updateLocalStorage();
    }
});

// Support hitting "Enter" key to add items
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

// Initial render
renderTasks();
