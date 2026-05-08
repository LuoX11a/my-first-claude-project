// 点击计数器
let clickCount = 0;
const clickMeBtn = document.getElementById('clickMe');
const counterDisplay = document.getElementById('counterDisplay');

clickMeBtn.addEventListener('click', () => {
  clickCount++;
  if (clickCount === 1) {
    counterDisplay.textContent = '你已经点击了 1 次';
  } else {
    counterDisplay.textContent = `你已经点击了 ${clickCount} 次`;
  }
});

// 待办事项
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodo');
const todoList = document.getElementById('todoList');

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${text}</span>
    <button class="delete">删除</button>
  `;

  li.querySelector('.delete').addEventListener('click', () => {
    li.remove();
  });

  todoList.appendChild(li);
  todoInput.value = '';
  todoInput.focus();
}

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

// 当前年份
document.getElementById('currentYear').textContent = new Date().getFullYear();
