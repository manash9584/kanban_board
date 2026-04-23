// ===============================
// Kanban Board Script
// ===============================

let taskIdCounter = 0;

// Load saved data on start
window.onload = function () {
  loadTasks();
};

// -------------------------------
// Add Task
// -------------------------------
function addTask(column) {
  const input = document.getElementById(`${column}-input`);
  const text = input.value.trim();

  if (!text) return;

  const task = createTaskElement(text);
  document.getElementById(column).appendChild(task);

  input.value = "";
  saveTasks();
}

// -------------------------------
// Create Task Element
// -------------------------------
function createTaskElement(text, id = null) {
  const div = document.createElement("div");
  div.className = "task";
  div.draggable = true;

  div.id = id || `task-${taskIdCounter++}`;
  div.innerText = text;

  // Drag Start
  div.addEventListener("dragstart", drag);

  // Delete on double click
  div.addEventListener("dblclick", function () {
    div.remove();
    saveTasks();
  });

  return div;
}

// -------------------------------
// Drag & Drop Functions
// -------------------------------
function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();

  const taskId = ev.dataTransfer.getData("text");
  const task = document.getElementById(taskId);

  let column = ev.target;

  // Ensure correct column container
  while (!column.classList.contains("column")) {
    column = column.parentElement;
  }

  const container = column.querySelector("div[id]");
  container.appendChild(task);

  saveTasks();
}

// -------------------------------
// Save to LocalStorage
// -------------------------------
function saveTasks() {
  const data = {
    todo: [],
    inprogress: [],
    done: []
  };

  ["todo", "inprogress", "done"].forEach(col => {
    const column = document.getElementById(col);
    const tasks = column.querySelectorAll(".task");

    tasks.forEach(task => {
      data[col].push({
        id: task.id,
        text: task.innerText
      });
    });
  });

  localStorage.setItem("kanban-data", JSON.stringify(data));
}

// -------------------------------
// Load from LocalStorage
// -------------------------------
function loadTasks() {
  const saved = localStorage.getItem("kanban-data");

  if (!saved) return;

  const data = JSON.parse(saved);

  Object.keys(data).forEach(col => {
    const column = document.getElementById(col);

    data[col].forEach(task => {
      const taskEl = createTaskElement(task.text, task.id);
      column.appendChild(taskEl);
    });
  });
}
