const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const addBtn = document.getElementById("addBtn");
const tasksContainer = document.getElementById("tasksContainer");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");
const emptyText = document.getElementById("emptyText");
const darkBtn = document.getElementById("darkModeBtn");
const date = document.getElementById("date");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let totalTasks = 0;
let completedTasks = 0;

date.textContent = new Date().toDateString();

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Load saved tasks
tasks.forEach(task => {
  createTask(task.name, task.time);
});

addBtn.addEventListener("click", function () {

  const taskName = taskInput.value;
  const taskTime = timeInput.value;

  if (taskName === "" || taskTime === "") {
    alert("Please enter task and time");
    return;
  }

  const task = {
    name: taskName,
    time: taskTime
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  createTask(taskName, taskTime);

  taskInput.value = "";
  timeInput.value = "";
});

function createTask(taskName, taskTime) {

  emptyText.style.display = "none";

  const taskCard = document.createElement("div");
  taskCard.classList.add("task-card");

  if (taskTime < 15) {
    taskCard.classList.add("short-task");
  }

  taskCard.innerHTML = `
    <h3>${taskName}</h3>
    <p class="time">${taskTime}:00</p>

    <div class="buttons">
      <button class="start-btn">Start</button>
      <button class="pause-btn">Pause</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  tasksContainer.appendChild(taskCard);

  totalTasks++;

  const startBtn = taskCard.querySelector(".start-btn");
  const pauseBtn = taskCard.querySelector(".pause-btn");
  const deleteBtn = taskCard.querySelector(".delete-btn");
  const timeText = taskCard.querySelector(".time");

  let timeLeft = taskTime * 60;
  let timer;

  startBtn.addEventListener("click", function () {

    timer = setInterval(() => {

      if (timeLeft > 0) {
        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        timeText.textContent =
          `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

      } else {

        clearInterval(timer);

        timeText.textContent = "Completed!";
        taskCard.style.backgroundColor = "#d4edda";

        completedTasks++;

        let percent = (completedTasks / totalTasks) * 100;

        progress.style.width = percent + "%";
        progressText.textContent = Math.floor(percent) + "% Completed";

        if (percent === 100) {
          progressText.textContent = "Good Job";
        }

      }

    }, 1000);

  });

  pauseBtn.addEventListener("click", function () {
    clearInterval(timer);
  });

  deleteBtn.addEventListener("click", function () {
    taskCard.remove();
  });
}