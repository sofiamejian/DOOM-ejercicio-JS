
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.className = "task-item";

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "x";
  deleteBtn.setAttribute("aria-label", "Eliminar tarea");

  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.append(textSpan, deleteBtn);
  taskList.appendChild(li);
  saveTasks();
}


function saveTasks() {
  const tasks = Array.from(document.querySelectorAll(".task-item .task-text"))
    .map(el => el.textContent);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (!saved) return;
  try {
    JSON.parse(saved).forEach(t => createTaskElement(t));
  } catch (e) {
    console.error("Error leyendo tareas:", e);
  }
}

function addTaskFromInput() {
  const text = taskInput.value.trim();
  if (!text) return;
  createTaskElement(text);
  taskInput.value = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTaskFromInput);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTaskFromInput();
});

loadTasks();


