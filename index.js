const taskBox = (taskName, priority, status, taskIndex) => {
  const priorityColor = {
    High: "text-red-600",
    Medium: "text-yellow-600",
    Low: "text-green-600",
  };

  return `
        <div
            id=${taskIndex}-${taskName}
            class="bg-white px-10 rounded-tl-lg rounded-br-lg text-sm py-4.5 w-full flex justify-between items-center font-bold"
          >
            <p>${taskName}</p>
            <div class="flex w-3/5 justify-between items-center">
              <p class="${priorityColor[priority]}">${priority}</p>
              <div class="flex w-[55%] justify-between items-center">
                <p>${status}</p>
                <div class="space-x-2 font-semibold text-xl">
                  <i title="Edit"
                    data-id="${taskIndex}" data-action="edit" class="fa-regular fa-pen-to-square text-blue-700 cursor-pointer"></i
                  >
                  <i title="Delete"
                    data-id="${taskIndex}" data-action="delete" class="fa-regular fa-trash-can text-red-500 cursor-pointer"></i
                  >
                </div>
              </div>
            </div>
          </div>
    `;
};

let taskListData = [
  {
    name: "Java Homework",
    priority: "High",
    status: "Progress",
  },

  {
    name: "Korean Homework",
    priority: "Medium",
    status: "Progress",
  },

  {
    name: "Java Project",
    priority: "Low",
    status: "Progress",
  },
];

const tasks = document.getElementById("tasks");

const cancelDelete = document.getElementById("cancel-delete");
const cancelUpdate = document.getElementById("cancel-update");

const updateTaskPopUp = document.getElementById("update-task-popup");
const deleteTaskPopUp = document.getElementById("delete-task-popup");

const addTaskPopUp = document.getElementById("add-task-popup");

const regex = /[A-Za-z0-9_$]+/;

const renderTasks = () => {
  tasks.innerHTML = taskListData
    .map((task, index) => taskBox(task.name, task.priority, task.status, index))
    .join("");
};

renderTasks();

let selectedItemId = null;

document.addEventListener("click", (e) => {
  const action = e.target.getAttribute("data-action");
  const id = e.target.getAttribute("data-id");

  switch (action) {
    case "add-task-button":
      addTaskPopUp.classList.add("visible");
      break;

    case "close-add-task":
      addTaskPopUp.classList.remove("visible");
      break;

    case "edit":
      selectedItemId = id;

      for (let input of document.querySelectorAll("input")) {
        if (
          input.getAttribute("value") === taskListData[selectedItemId].priority
        )
          input.checked = true;
        if (input.getAttribute("value") === taskListData[selectedItemId].status)
          input.checked = true;
      }
      document.querySelector('input[name="task-name"]').value =
        taskListData[selectedItemId].name;
      updateTaskPopUp.classList.add("visible");
      break;

    case "delete":
      selectedItemId = id;
      deleteTaskPopUp.classList.add("visible");
      break;

    case "cancel-update":
      selectedItemId = null;
      updateTaskPopUp.classList.remove("visible");
      break;

    case "cancel-delete":
      selectedItemId = null;
      deleteTaskPopUp.classList.remove("visible");
      break;

    case "confirm-delete":
      if (selectedItemId !== null) {
        taskListData.splice(selectedItemId, 1);
        deleteTaskPopUp.classList.remove("visible");
        selectedItemId = null;
        renderTasks();
      }
      break;

    case "confirm-update":
      e.preventDefault();

      const taskName = document.querySelector('input[name="task-name"]').value;
      const priority = document.querySelector(
        'input[name="priority"]:checked',
      ).value;
      const status = document.querySelector(
        'input[name="status"]:checked',
      ).value;

      if (regex.test(taskName)) {
        if (selectedItemId !== null) {
          taskListData[selectedItemId].name = taskName;
          taskListData[selectedItemId].priority = priority;
          taskListData[selectedItemId].status = status;
          selectedItemId = null;
          updateTaskPopUp.classList.remove("visible");
          renderTasks();
        }
      } else {
        alert("Task name cannot be empty");
      }

      break;

    case "add-task":
      e.preventDefault();

      const newTaskName = document.querySelector(
        'input[name="new-task-name"]',
      ).value;
      const newPriority = document.querySelector(
        'input[name="new-priority"]:checked',
      ).value;
      const newStatus = document.querySelector(
        'input[name="new-status"]:checked',
      ).value;

      if (regex.test(newTaskName)) {
        taskListData.push({
          name: newTaskName,
          priority: newPriority,
          status: newStatus,
        });

        document.getElementById("add-task-form").reset();

        addTaskPopUp.classList.remove("visible");

        renderTasks();
      } else {
        alert("Task name cannot be empty");
      }

      break;
  }
});
