let tasks = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const deadlineInput = document.getElementById("deadlineInput");

  const task = taskInput.value.trim();
  const deadline = deadlineInput.value;

  if (task === "") return;

  tasks.push({ task, deadline });
  taskInput.value = "";
  deadlineInput.value = "";

  renderTasks();
}

function renderTasks(filtered = tasks) {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  filtered.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const infoDiv = document.createElement("div");
    infoDiv.className = "task-info";

    const title = document.createElement("span");
    title.textContent = t.task;

    infoDiv.appendChild(title);

    if (t.deadline) {
      const date = document.createElement("span");
      date.className = "task-deadline";
      date.innerHTML = "📅 " + t.deadline;
      infoDiv.appendChild(date);
    }

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => {
      tasks.splice(i, 1);
      renderTasks();
    };

    li.appendChild(infoDiv);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function handleKeyPress(e) {
  if (e.key === "Enter") {
    addTask();
  }
}

function toggleMode() {
  document.body.classList.toggle("dark-mode");
}

function sortByNearest() {
  const withDeadline = tasks.filter(t => t.deadline).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  const withoutDeadline = tasks.filter(t => !t.deadline);
  renderTasks([...withDeadline, ...withoutDeadline]);
}

function sortByFarthest() {
  const withDeadline = tasks.filter(t => t.deadline).sort((a, b) => new Date(b.deadline) - new Date(a.deadline));
  const withoutDeadline = tasks.filter(t => !t.deadline);
  renderTasks([...withDeadline, ...withoutDeadline]);
}

function filterByMonth() {
  const month = document.getElementById("monthFilter").value;
  if (!month) return renderTasks();

  const filtered = tasks.filter(t => {
    if (!t.deadline) return false;
    return new Date(t.deadline).getMonth() + 1 === parseInt(month);
  });

  renderTasks(filtered);
}
