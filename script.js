const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const toggleThemeBtn = document.getElementById("toggleTheme");

let taskCount = 0;

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleThemeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="btn small complete">✔️</button>
      <button class="btn small delete">❌</button>
    </div>
  `;

  const completeBtn = li.querySelector(".complete");
  const deleteBtn = li.querySelector(".delete");

  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateCounter(-1);
  });

  taskList.appendChild(li);
  taskInput.value = "";
  updateCounter(1);
}

function updateCounter(change) {
  taskCount += change;
  taskCounter.textContent = `${taskCount} Task${taskCount !== 1 ? "s" : ""}`;
}
