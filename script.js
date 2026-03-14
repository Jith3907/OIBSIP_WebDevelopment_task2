const STORAGE_KEY = "basic_todo_app_tasks_v1";

let tasks = [];

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      tasks = [];
      return;
    }
    const parsed = JSON.parse(raw);
    tasks = Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to load tasks from storage", err);
    tasks = [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(16).slice(2);
}

function formatTimestamp(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const inputEl = document.getElementById("task-input");
const addBtn = document.getElementById("add-task-btn");
const pendingListEl = document.getElementById("pending-list");
const completedListEl = document.getElementById("completed-list");

function renderTasks() {
  pendingListEl.innerHTML = "";
  completedListEl.innerHTML = "";

  const pending = tasks.filter((t) => t.status === "pending");
  const completed = tasks.filter((t) => t.status === "completed");

  pending.forEach((task) => {
    const li = createTaskItemElement(task);
    pendingListEl.appendChild(li);
  });

  completed.forEach((task) => {
    const li = createTaskItemElement(task);
    completedListEl.appendChild(li);
  });
}

function createTaskItemElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  if (task.status === "completed") li.classList.add("completed");
  li.dataset.id = task.id;

  const main = document.createElement("div");
  main.className = "task-main";

  const textSpan = document.createElement("div");
  textSpan.className = "task-text";
  if (task.status === "completed") textSpan.classList.add("completed-text");
  textSpan.textContent = task.text;
  main.appendChild(textSpan);

  const timestamps = document.createElement("div");
  timestamps.className = "task-timestamps";

  const created = document.createElement("span");
  created.innerHTML =
    '<span class="timestamp-label">Created</span> ' +
    formatTimestamp(task.createdAt);
  timestamps.appendChild(created);

  if (task.completedAt) {
    const completion = document.createElement("span");
    completion.innerHTML =
      '<span class="timestamp-label">Completed</span> ' +
      formatTimestamp(task.completedAt);
    timestamps.appendChild(completion);
  }

  main.appendChild(timestamps);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  if (task.status === "pending") {
    const completeBtn = document.createElement("button");
    completeBtn.className = "task-btn complete";
    completeBtn.innerHTML = '<span class="icon">✓</span><span>Complete</span>';
    completeBtn.addEventListener("click", () => completeTask(task.id));
    actions.appendChild(completeBtn);
  }

  const editBtn = document.createElement("button");
  editBtn.className = "task-btn edit";
  editBtn.innerHTML = '<span class="icon">✎</span><span>Edit</span>';
  editBtn.addEventListener("click", () => startEditTask(task.id));
  actions.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-btn delete";
  deleteBtn.innerHTML = '<span class="icon">🗑</span><span>Delete</span>';
  deleteBtn.addEventListener("click", () => deleteTask(task.id));
  actions.appendChild(deleteBtn);

  li.appendChild(main);
  li.appendChild(actions);

  return li;
}

function addTask() {
  const text = inputEl.value.trim();
  if (!text) return;

  const now = new Date().toISOString();
  const newTask = {
    id: createId(),
    text,
    status: "pending",
    createdAt: now,
    completedAt: null,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  inputEl.value = "";
  inputEl.focus();
}

function completeTask(id) {
  const now = new Date().toISOString();
  tasks = tasks.map((t) =>
    t.id === id
      ? { ...t, status: "completed", completedAt: t.completedAt || now }
      : t
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function startEditTask(id) {
  const li =
    pendingListEl.querySelector(`li[data-id="${id}"]`) ||
    completedListEl.querySelector(`li[data-id="${id}"]`);
  if (!li) return;

  const main = li.querySelector(".task-main");
  const textDiv = main.querySelector(".task-text");
  const originalText = textDiv.textContent;

  const input = document.createElement("input");
  input.type = "text";
  input.className = "task-edit-input";
  input.value = originalText;

  main.insertBefore(input, textDiv);
  main.removeChild(textDiv);
  input.focus();
  input.select();

  const finishEdit = (save) => {
    const newValue = input.value.trim();
    const finalText = save && newValue ? newValue : originalText;

    tasks = tasks.map((t) =>
      t.id === id
        ? {
            ...t,
            text: finalText,
          }
        : t
    );
    saveTasks();
    renderTasks();
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      finishEdit(true);
    } else if (e.key === "Escape") {
      finishEdit(false);
    }
  });

  input.addEventListener("blur", () => {
    finishEdit(true);
  });
}

addBtn.addEventListener("click", addTask);

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

loadTasks();
renderTasks();

