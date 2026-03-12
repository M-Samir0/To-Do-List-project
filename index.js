const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function (e) {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("please enter a task");
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.classList.add("task-wrapper");
  console.log("ADD CLICKED");

  const taskItem = document.createElement("div");
  taskItem.classList.add("task-item");
  console.log("TEXT:", taskText);

  const span = document.createElement("span");
  span.textContent = taskText;
  taskItem.appendChild(span);

  span.addEventListener("click", function () {
    span.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    wrapper.remove();
  });

  const hrBottom = document.createElement("hr");

  taskItem.appendChild(span);
  taskItem.appendChild(deleteBtn);

  wrapper.appendChild(taskItem);
  wrapper.appendChild(hrBottom);

  taskList.appendChild(wrapper);

  taskInput.value = "";
});
