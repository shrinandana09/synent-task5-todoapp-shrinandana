let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}
if (text === "") {
  alert("Please enter a task");
  return;
}
function renderTasks() {
  let list = document.getElementById("taskList");
  let emptyState = document.getElementById("emptyState");
  let countEl = document.getElementById("taskCount");

  let filteredTasks = getFilteredTasks();

  list.innerHTML = "";

  let activeCount = tasks.filter((t) => !t.completed).length;
  countEl.textContent = `${activeCount} task${activeCount === 1 ? "" : "s"} left • filter: ${currentFilter}`;


  if (tasks.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  if (filteredTasks.length === 0) {
    emptyState.style.display = "block";
    emptyState.textContent =
      currentFilter === "completed" ? "No completed tasks yet." : "No active tasks yet.";
    return;
  }

  emptyState.style.display = "none";
  emptyState.textContent = "No tasks yet. Add one above ✨";

  tasks.forEach((task, index) => {
    if (!filteredTasks.includes(task)) return;

    let li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-toggle" onclick="toggleTask(${index})">
        <span class="task-check" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.5 5.5L8.5 13.5L3.5 8.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="task-text">${task.text}</span>
      </div>
      <button class="delete-btn" onclick="deleteTask(${index})" aria-label="Delete task">X</button>
    `;

    list.appendChild(li);
  });
}

function setFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === filter);
  });

  renderTasks();
}

function syncAddButton() {

  let input = document.getElementById("taskInput");
  let addBtn = document.getElementById("addBtn");
  let text = input.value.trim();
  addBtn.disabled = text === "";
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({ text: text, completed: false });
  input.value = "";

  saveTasks();
  renderTasks();

  input.focus();
  syncAddButton();
}


function deleteTask(index) {
  let task = tasks[index];
  let ok = confirm(`Delete task: "${task.text}"?`);
  if (!ok) return;

  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}


function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Enter-to-add UX
document.addEventListener("DOMContentLoaded", () => {
  let input = document.getElementById("taskInput");
  renderTasks();

  syncAddButton();
  input.focus();

  input.addEventListener("input", () => syncAddButton());
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
    if (e.key === "Escape") {
      input.value = "";
      syncAddButton();
    }
  });
});


document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
