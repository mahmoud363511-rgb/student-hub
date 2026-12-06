function calculateGrade() {
  let grade = Number(prompt("اكتب درجتك:"));
  let total = Number(prompt("اكتب الدرجة النهائية:"));

  if (total <= 0 || grade < 0 || grade > total) {
    alert("راجع الدرجات وحاول تاني");
    return;
  }

  let percentage = (grade / total) * 100;

  alert("نسبتك هي: " + percentage.toFixed(2) + "%");
}
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") {
    alert("اكتب المهمة أولاً");
    return;
  }

  let li = document.createElement("li");
  li.textContent = task;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
let tasks = [];

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;

    let button = document.createElement("button");
    button.textContent = "حذف";

    button.onclick = function() {
      tasks.splice(index, 1);
      saveTasks();
    };

    li.appendChild(button);
    list.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
  showTasks();
}

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if (task === "") return;

  tasks.push(task);
  input.value = "";

  saveTasks();
}


function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.onchange = function() {
      li.style.textDecoration = checkbox.checked
        ? "line-through"
        : "none";
    };

    li.appendChild(checkbox);
    li.appendChild(document.createTextNode(" " + task));

    list.appendChild(li);
  });
}

console.log(localStorage.getItem("studentTasks"));
let studySchedule = JSON.parse(localStorage.getItem("studySchedule")) || [];

function addStudy() {
  let subject = document.getElementById("subject").value.trim();
  let day = document.getElementById("studyDay").value;
  let time = document.getElementById("studyTime").value;

  if (!subject || !day || !time) {
    alert("من فضلك اكتب كل البيانات");
    return;
  }

  studySchedule.push({ subject, day, time });
studySchedule.push({ subject, day, time });

localStorage.setItem("studySchedule", JSON.stringify(studySchedule));

showStudy();
  showStudy();

  document.getElementById("subject").value = "";
  document.getElementById("studyDay").value = "";
  document.getElementById("studyTime").value = "";
}

function showStudy() {
  let list = document.getElementById("studyList");
  list.innerHTML = "";

  studySchedule.forEach((item, index) => {
    let div = document.createElement("div");
    div.className = "study-item";

    let info = document.createElement("p");
    info.textContent = item.day + " - " + item.subject + " - " + item.time;

    let btn = document.createElement("button");
    btn.textContent = "حذف";

    btn.onclick = function() {
      studySchedule.splice(index, 1);
      showStudy();
    };

    div.appendChild(info);
    div.appendChild(btn);
    list.appendChild(div);
  });
}
showStudy();
