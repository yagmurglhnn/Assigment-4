import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const taskList = document.getElementById("taskList");
const statusMessage = document.getElementById("statusMessage");

const taskManager = new TaskManager();

function renderTasks(tasks) {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";
    if (task.completed) taskDiv.classList.add("completed");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const toggleButton = document.createElement("button");
    toggleButton.textContent = "Toggle";
    toggleButton.addEventListener("click", () => {
      taskManager.toggleTask(task.id);
      renderTasks(taskManager.tasks);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      taskManager.removeTask(task.id);
      renderTasks(taskManager.tasks);
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleButton);
    taskDiv.appendChild(deleteButton);

    taskList.appendChild(taskDiv);
  });
}

async function loadTasks() {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawData = await fetchTasks();

    const jsonData = JSON.stringify(rawData);
    const parsedData = JSON.parse(jsonData);

    const tasks = parsedData.map(
      (item) => new Task(item.id, item.title, item.completed)
    );

    taskManager.setTasks(tasks);
    renderTasks(taskManager.tasks);

    statusMessage.textContent = "";
  } catch {
    statusMessage.textContent = "Failed to load tasks.";
  }
}

loadTasksBtn.addEventListener("click", loadTasks);
