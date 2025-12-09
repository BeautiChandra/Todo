const inputText = document.querySelector(".input_field");
const addBtn = document.querySelector(".btn");
const list = document.querySelector("#todolist");

addBtn.addEventListener("click", () => {
  const task = inputText.value.trim();

  if (task === "") {
    alert("Please write something...");
    return;
  }
  addTask(task);
  inputText.value = "";
});
const addTask = (task) => {
  list.style.display = "block";

  const box = document.createElement("div");
  box.className = "box";
  const li = document.createElement("li");
  li.textContent = task;

  //create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "Up";
  deleteBtn.addEventListener("click", () => {
    box.remove();
  });

  //create edit button
  const editBtn = document.createElement("button");
  editBtn.className = "Up";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const currentTask = li.textContent;

    const newTask = prompt("Edit Your Task: ", currentTask);

    if (newTask === null) return;

    const trimmed = newTask.trim();

    if (newTask === "") {
      alert("task cannot be empty!");
      return;
    }
    if (trimmed === currentTask) {
      alert("same task cannot edit.");
      return;
    }
    li.textContent = trimmed;
  });

  //button div
  const btnDiv = document.createElement("div");
  btnDiv.className = "update";
  btnDiv.appendChild(editBtn);
  btnDiv.appendChild(deleteBtn);

  list.appendChild(box);
  box.appendChild(li);
  box.appendChild(btnDiv);
};
