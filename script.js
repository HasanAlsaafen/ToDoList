let todos = JSON.parse(localStorage.getItem("todos")) || [];
const API = new URL("https://jsonplaceholder.typicode.com/todos");
const footer = document.querySelector("footer");
const body = document.querySelector("body");
const table = document.querySelector("tbody");

async function fetchTodo() {
  await fetch(API.href)
    .then((res) => res.json())
    .then((data) => {
      todos = data;
      localStorage.setItem("todos", JSON.stringify(todos));
      renderTodos();
    })
    .catch((err) => console.error(err));
  console.log(todos);
}
function complete(id) {
  let done = todos.find((todo) => Number(todo.id) == Number(id));
  console.log(done.completed);
  console.log(id);
  1;
  done.completed = true;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}
function undone(id) {
  let undone = todos.find((todo) => Number(todo.id) == Number(id));
  console.log(undone.completed);
  console.log(id);
  undone.completed = false;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}
function remove(id) {
  let filtered = todos.filter((todo) => Number(todo.id) != Number(id));
  console.log(filtered);
  console.log(id);
  localStorage.setItem("todos", JSON.stringify(filtered));
  renderTodos();
}
if (todos.length === 0) fetchTodo();
else renderTodos();
function renderTodos(list = todos) {
  table.innerHTML = "";

  footer.innerHTML = "";

  todos = JSON.parse(localStorage.getItem("todos"));
  for (let todo of list) {
    let row = document.createElement("tr");

    table.appendChild(row);
    let status;
    for (let key in todo) {
      let cell = document.createElement("td");
      if (key === "completed") {
        status = todo[key];
        if (todo[key]) {
          cell.innerHTML = "Done";
          row.classList.add("done-task");
        } else cell.innerHTML = "Pending";
        row.appendChild(cell);

        continue;
      }
      cell.innerText = todo[key];

      row.appendChild(cell);
    }

    const buttons = document.createElement("td");
    buttons.classList.add("modfication");

    const doneBtn = document.createElement("button");
    doneBtn.classList.add("btn", "done-btn");
    !status ? (doneBtn.innerText = "Done") : (doneBtn.innerText = "Undone");
    if (!status) {
      doneBtn.addEventListener("click", () => complete(todo.id));
    } else {
      doneBtn.addEventListener("click", () => undone(todo.id));
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("btn", "delete-btn");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => openModal(todo.id));

    buttons.appendChild(doneBtn);
    buttons.appendChild(deleteBtn);
    row.appendChild(buttons);

    table.appendChild(row);
  }
  let totalTasks = document.createElement("p");
  totalTasks.innerHTML = `Total tasks : ${todos.length}`;

  footer.appendChild(totalTasks);
  body.appendChild(footer);
}
const addButton = document.querySelector(".add-btn");
addButton.addEventListener("click", () => {
  const addInput = document.querySelector(".add-text");
  if (addInput.value.trim() != "") {
    console.log(addInput.innerHTML);
    let id = todos.reduce(
      (max, todo) => Math.max(max, todo.id),
      Number.MIN_SAFE_INTEGER
    );
    id++;
    let temp = {
      userId: 1,
      id: id,
      title: addInput.value,
      completed: false,
    };
    todos.push(temp);
    localStorage.setItem("todos", JSON.stringify(todos));
    addInput.value = "";
    renderTodos();
  }
});
const searchByStatus = document.querySelector(
  ".search-by-status #choose-status"
);

searchByStatus.addEventListener("change", (e) => {
  const status = e.target.value;

  let filteredTodos = todos;
  if (status === "true") {
    filteredTodos = todos.filter((t) => t.completed);
  } else if (status === "false") {
    filteredTodos = todos.filter((t) => !t.completed);
  }

  renderTodos(filteredTodos);
});
const searchById = document.querySelector(".search-by-id input");

searchById.addEventListener("change", (e) => {
  const id = e.target.value;

  filteredTodos = todos.filter((t) => t.id == id);

  renderTodos(filteredTodos);
});
const modal = document.querySelector(".modal");
const deleteModal = document.querySelector(".delete-modal");
const backModal = document.querySelector(".back-btn");
function openModal(id) {
  modal.style.display = "flex";
  deleteModal.addEventListener("click", () => {
    remove(id);

    renderTodos();
    modal.style.display = "none";
  });
  backModal.addEventListener("click", () => {
    modal.style.display = "none";
  });
}
