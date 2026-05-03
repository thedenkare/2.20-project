const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeIcon.src = "https://img.icons8.com/ios-glyphs/30/000000/moon-symbol.png";
    } else {
        themeIcon.src = "https://img.icons8.com/ios-glyphs/30/ffffff/sun--v1.png";
    }
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && todoInput.value.trim() !== "") {
        createTodo(todoInput.value);
        todoInput.value = "";
    }
});

function createTodo(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <div class="circle"></div>
        <span>${text}</span>
    `;
    
    li.querySelector('.circle').addEventListener('click', function() {
        this.parentElement.style.textDecoration = 'line-through';
        this.parentElement.style.opacity = '0.5';
    });

    todoList.appendChild(li);
    updateCount();
}

function updateCount() {
    const count = todoList.children.length;
    document.getElementById('items-count').innerText = `${count} items left`;
}