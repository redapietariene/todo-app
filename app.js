const STORAGE_KEY = "todos";
const THEME_KEY = "theme";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("todo-counter");
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.checked = theme === "dark";
}

themeToggle.addEventListener("change", () => {
  const next = themeToggle.checked ? "dark" : "light";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  const todos = loadTodos();
  list.innerHTML = "";

  const completedCount = todos.filter((t) => t.completed).length;
  counter.textContent = `${completedCount} / ${todos.length} tasks completed`;

  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "No tasks yet. Add your first one above.";
    list.appendChild(empty);
    return;
  }

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "todo-item" + (todo.completed ? " completed" : "");
    item.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;
    text.addEventListener("click", () => {
      if (todo.completed) {
        showEditBlockedMessage(item);
      } else {
        startEditing(item, todo);
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    item.appendChild(checkbox);
    item.appendChild(text);
    item.appendChild(deleteBtn);
    list.appendChild(item);
  });
}

function startEditing(item, todo) {
  const textSpan = item.querySelector(".todo-text");

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "todo-edit-input";
  editInput.value = todo.text;

  item.replaceChild(editInput, textSpan);
  editInput.focus();
  editInput.select();

  editInput.addEventListener("blur", () => {
    const newText = editInput.value.trim();
    editTodoText(todo.id, newText || todo.text);
  });

  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      editInput.blur();
    }
  });
}

function showEditBlockedMessage(item) {
  const existing = list.querySelector(".edit-blocked-message");
  if (existing) existing.remove();

  const message = document.createElement("p");
  message.className = "edit-blocked-message";
  message.textContent = "Inline editing for completed tasks is not allowed.";
  item.after(message);

  const removeMessage = () => message.remove();
  setTimeout(removeMessage, 3000);
  document.addEventListener("click", (e) => {
    if (e.target !== item.querySelector(".todo-text")) removeMessage();
  }, { once: true });
}

function editTodoText(id, newText) {
  const todos = loadTodos();
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.text = newText;
    saveTodos(todos);
    render();
  }
}

function addTodo(text) {
  const todos = loadTodos();
  todos.push({
    id: Date.now().toString(),
    text,
    completed: false,
  });
  saveTodos(todos);
  render();
}

function toggleTodo(id) {
  const todos = loadTodos();
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos(todos);
    render();
  }
}

function deleteTodo(id) {
  const todos = loadTodos().filter((t) => t.id !== id);
  saveTodos(todos);
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  addTodo(text);
  input.value = "";
  input.focus();
});

render();
