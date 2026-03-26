// Your Todo List App implementation will go here!


let todos = [];



const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');
const errorMessage = document.querySelector('#error-message');
const todoCount = document.querySelector('#todo-count');



document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderTodos();
  updateTodoCount();

  form.addEventListener('submit', handleFormSubmit);
  todoList.addEventListener('click', handleListClick);
  todoList.addEventListener('change', handleToggle);
});


function handleFormSubmit(e) {
  e.preventDefault();

  const text = input.value.trim();

  // Validation
  if (!text) {
    showError('Please enter a todo');
    return;
  }

  if (text.length < 3) {
    showError('Todo must be at least 3 characters');
    return;
  }

  hideError();

  addTodo(text);
  input.value = '';
}



function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('show');

  setTimeout(() => {
    hideError();
  }, 3000);
}

function hideError() {
  errorMessage.classList.remove('show');
}



function addTodo(text) {
  const newTodo = {
    id: Date.now().toString(),
    text: text,
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.push(newTodo);
  updateUI();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );

  updateUI();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  updateUI();
}



function handleListClick(e) {
  const todoItem = e.target.closest('.todo-item');
  if (!todoItem) return;

  const id = todoItem.dataset.id;

  if (e.target.classList.contains('delete-btn')) {
    deleteTodo(id);
  }
}

function handleToggle(e) {
  if (e.target.type === 'checkbox') {
    const todoItem = e.target.closest('.todo-item');
    const id = todoItem.dataset.id;
    toggleTodo(id);
  }
}


function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    todoList.innerHTML = '<li class="empty-state">No todos yet. Add one above!</li>';
    return;
  }

  todos.forEach(todo => {
    const element = createTodoElement(todo);
    todoList.appendChild(element);
  });
}

function createTodoElement(todo) {
  const li = document.createElement('li');

  li.className = `todo-item${todo.completed ? ' completed' : ''}`;
  li.setAttribute('data-id', todo.id);

  li.innerHTML = `
    <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
    <span class="todo-text"></span>
    <div class="todo-actions">
      <button class="delete-btn">Delete</button>
    </div>
  `;


  li.querySelector('.todo-text').textContent = todo.text;

  return li;
}



function updateUI() {
  saveTodos();
  renderTodos();
  updateTodoCount();
}

function updateTodoCount() {
  if (!todoCount) return;

  const active = todos.filter((todo) => !todo.completed).length;
  const total = todos.length;

  todoCount.textContent = `${active} of ${total} items remaining`;
}



function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
  const stored = localStorage.getItem('todos');
  if (stored) {
    todos = JSON.parse(stored);
  }
}