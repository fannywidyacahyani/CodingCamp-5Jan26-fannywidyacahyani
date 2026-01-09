const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const timeInput = document.getElementById("time-input");
const list = document.getElementById("todo-list");

const statusBtns = document.querySelectorAll(".status-filter button");
const filterDate = document.getElementById("filter-date");
const resetDateBtn = document.getElementById("reset-date");

let todos = [];
let statusFilter = "all";
let dateFilterValue = null;

form.addEventListener("submit", e => {
  e.preventDefault();

  if (!taskInput.value || !dateInput.value || !timeInput.value) {
    alert("Please fill task, date, and time!");
    return;
  }

  todos.push({
    id: Date.now(),
    task: taskInput.value,
    date: dateInput.value,
    time: timeInput.value,
    done: false
  });

  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";

  render();
});

statusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    statusBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    statusFilter = btn.dataset.filter;
    render();
  });
});

filterDate.addEventListener("change", () => {
  dateFilterValue = filterDate.value;
  render();
});

/* RESET DATE FILTER */
resetDateBtn.addEventListener("click", () => {
  dateFilterValue = null;
  filterDate.value = "";
  render();
});

function render() {
  list.innerHTML = "";

  let filtered = [...todos];

  if (statusFilter === "done") {
    filtered = filtered.filter(t => t.done);
  } else if (statusFilter === "pending") {
    filtered = filtered.filter(t => !t.done);
  }

  if (dateFilterValue) {
    filtered = filtered.filter(t => t.date === dateFilterValue);
  }

  filtered.forEach(todo => {
    const card = document.createElement("div");
    card.className = "task-card" + (todo.done ? " done" : "");

    card.innerHTML = `
      <h4>${todo.task}</h4>
      <small>${todo.date} • ${todo.time}</small>
      <div class="task-actions">
        <button onclick="toggleTask(${todo.id})">✔</button>
        <button onclick="deleteTask(${todo.id})">✕</button>
      </div>
    `;

    list.appendChild(card);
  });
}

function toggleTask(id) {
  todos = todos.map(t =>
    t.id === id ? { ...t, done: !t.done } : t
  );
  render();
}

function deleteTask(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}
