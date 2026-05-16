/**
 * メインアプリケーション - Main Application
 * Codebuff デモ用
 */

document.addEventListener('DOMContentLoaded', () => {
  // ===== タブ切り替え =====
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // ===== Todo 機能 =====
  const todoInput = document.getElementById('todo-input');
  const todoAddBtn = document.getElementById('todo-add-btn');
  const todoList = document.getElementById('todo-list');
  const todoCount = document.getElementById('todo-count');
  const todoClearBtn = document.getElementById('todo-clear-btn');

  let todos = [];

  function renderTodos() {
    todoList.innerHTML = '';
    const activeTodos = todos.filter(t => !t.completed);
    todoCount.textContent = `${todos.length} 件のタスク (完了: ${todos.length - activeTodos.length})`;

    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.completed ? ' completed' : '');
      li.innerHTML = `
        <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} />
        <span class="todo-text">${escapeHtml(todo.text)}</span>
        <button class="todo-delete-btn" title="削除">✕</button>
      `;

      const checkbox = li.querySelector('.todo-checkbox');
      checkbox.addEventListener('change', () => {
        todos[index].completed = checkbox.checked;
        renderTodos();
      });

      const deleteBtn = li.querySelector('.todo-delete-btn');
      deleteBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        renderTodos();
      });

      todoList.appendChild(li);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  todoAddBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text) {
      todos.push({ text, completed: false });
      todoInput.value = '';
      renderTodos();
    }
  });

  todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') todoAddBtn.click();
  });

  todoClearBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
  });

  // ===== 電卓機能 =====
  const calcDisplay = document.getElementById('calc-display');
  const calcButtons = document.querySelectorAll('.calc-btn:not(#calc-equals):not(#calc-clear)');
  const calcEquals = document.getElementById('calc-equals');
  const calcClear = document.getElementById('calc-clear');

  calcButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.value;
      if (['+', '-', '*', '/'].includes(val)) {
        calculator.chooseOperation(val);
      } else {
        calculator.appendNumber(val);
      }
      calcDisplay.textContent = calculator.getDisplay();
    });
  });

  calcEquals.addEventListener('click', () => {
    calculator.compute();
    calcDisplay.textContent = calculator.getDisplay();
  });

  calcClear.addEventListener('click', () => {
    calculator.clear();
    calcDisplay.textContent = calculator.getDisplay();
  });

  // ===== 挨拶機能 =====
  const greetingName = document.getElementById('greeting-name');
  const greetingLang = document.getElementById('greeting-lang');
  const greetingBtn = document.getElementById('greeting-btn');
  const greetingOutput = document.getElementById('greeting-output');

  greetingBtn.addEventListener('click', () => {
    const name = greetingName.value.trim() || '...';
    const lang = greetingLang.value;
    greetingOutput.textContent = getGreeting(name, lang);
    greetingOutput.style.borderColor = 'var(--success)';
  });

  greetingName.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') greetingBtn.click();
  });

  // ===== データ取得機能 =====
  const dataType = document.getElementById('data-type');
  const dataFetchBtn = document.getElementById('data-fetch-btn');
  const dataOutput = document.getElementById('data-output');
  const dataLoading = document.getElementById('data-loading');

  dataFetchBtn.addEventListener('click', async () => {
    const type = dataType.value;
    dataLoading.classList.remove('hidden');
    dataOutput.innerHTML = '';

    try {
      const result = await fetchData(type);
      dataLoading.classList.add('hidden');

      const formatted = formatData(type, result.data);
      const lines = formatted.split('\n');

      dataOutput.innerHTML = lines.map(line => {
        const match = line.match(/^\[(\d+)\]\s(.+)$/);
        if (match) {
          return `<div class="data-item">
            <div class="item-title">${escapeHtml(match[2])}</div>
            <div class="item-sub">ID: ${match[1]}</div>
          </div>`;
        }
        return `<div>${escapeHtml(line)}</div>`;
      }).join('');

      dataOutput.style.borderColor = 'var(--success)';
    } catch (err) {
      dataLoading.classList.add('hidden');
      dataOutput.textContent = `❌ エラー: ${err.message}`;
      dataOutput.style.borderColor = 'var(--danger)';
    }
  });
});
