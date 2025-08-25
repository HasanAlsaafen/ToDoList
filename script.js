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

function renderTodos() {
  table.innerHTML = "";
  footer.innerHTML = "";

  todos = JSON.parse(localStorage.getItem("todos"));
  for (let todo of todos) {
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
    deleteBtn.addEventListener("click", () => remove(todo.id));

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
