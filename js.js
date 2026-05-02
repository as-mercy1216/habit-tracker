//////////////////////////////////////////////////////
// PAGE 1 → PAGE 2 LOGIC
//////////////////////////////////////////////////////

function goNext() {
  const user = {
    name: document.getElementById("fullName").value,
    age: document.getElementById("age").value,
    sex: document.getElementById("sex").value,
    favDay: document.getElementById("favDay").value,
    position: document.getElementById("position").value,
  };

  if (!user.name) {
    alert("Please enter your name");
    return;
  }

  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "page2.html";
}

//////////////////////////////////////////////////////
// PAGE 2 LOGIC (HABIT TRACKER)
//////////////////////////////////////////////////////

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Run only when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
});

function renderTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return;

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (!task || !task.text) return;

    const li = document.createElement("li");

    li.innerHTML = `
      <span style="text-decoration:${task.done ? "line-through" : "none"}">
        ${task.text}
      </span>

      <button onclick="toggleTask(${index})">
        ${task.done ? "Undo" : "Done"}
      </button>

      <button onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

// IMPORTANT: must be global for onclick to work
window.addTask = function () {
  const input = document.getElementById("taskInput");
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    text: text,
    done: false,
  });

  input.value = "";
  saveTasks();
  renderTasks();
};

window.toggleTask = function (index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
};

window.deleteTask = function (index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
};

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
