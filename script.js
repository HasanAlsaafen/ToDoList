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
async function remove(id) {
  let filtered = todos.filter((todo) => Number(todo.id) != Number(id));
  localStorage.setItem("todos", JSON.stringify(filtered));
  await fetch(API.href, {
    method: "DELETE",
    headers: { "Content-type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ id: id }),
  });
  renderTodos(filtered);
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

      if (key === "title") {
        cell.classList.add("todo-title");
        cell.dataset.id = todo.id;
        cell.innerText = todo[key];
        row.appendChild(cell);
        continue;
      }

      if (key === "completed") {
        status = todo[key];
        if (todo[key]) {
          cell.innerHTML = "Done";
          row.classList.add("done-task");
        } else {
          cell.innerHTML = "Pending";
        }
        row.appendChild(cell);
        continue;
      }

      if (key === "id") {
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
  let totalTasks = document.createElement("h3");
  totalTasks.innerHTML = `Total tasks : ${todos.length}`;

  footer.appendChild(totalTasks);
}
const addButton = document.querySelector(".add-btn");
const userSelect = document.getElementById("user-select");
addButton.addEventListener("click", async () => {
  const addInput = document.querySelector(".add-text");
  if (addInput.value.trim() != "" && userSelect.value != "") {
    console.log(addInput.innerHTML);
    let id = todos.reduce(
      (max, todo) => Math.max(max, todo.id),
      Number.MIN_SAFE_INTEGER
    );
    id++;

    let temp = {
      userId: userSelect.value,
      id: id,
      title: addInput.value,
      completed: false,
    };

    todos.push(temp);
    await fetch(API.href, {
      method: "POST",
      headers: { "Content-type": "application/json; charset=UTF-8" },
      body: JSON.stringify(temp),
    });
    localStorage.setItem("todos", JSON.stringify(todos));
    addInput.value = "";
    renderTodos();
  }
});
const all = document.querySelector(".all-btn");
const done = document.querySelector(".done-btn");
const pending = document.querySelector(".pending-btn");
all.addEventListener("click", () => {
  all.classList.add("checked");
  done.classList.remove("checked");
  pending.classList.remove("checked");
  renderTodos();
});
done.addEventListener("click", () => {
  done.classList.add("checked");
  all.classList.remove("checked");
  pending.classList.remove("checked");
  let filteredTodos = todos.filter((t) => t.completed);
  renderTodos(filteredTodos);
});
pending.addEventListener("click", () => {
  pending.classList.add("checked");
  all.classList.remove("checked");
  done.classList.remove("checked");
  let filteredTodos = todos.filter((t) => !t.completed);
  renderTodos(filteredTodos);
});

const modal = document.querySelector(".modal");
const deleteModal = document.querySelector(".delete-modal");
const backModal = document.querySelector(".back-btn");
function openModal(id) {
  modal.style.display = "flex";
  deleteModal.addEventListener("click", () => {
    remove(id);
    modal.style.display = "none";

    renderTodos();
  });
  backModal.addEventListener("click", () => {
    modal.style.display = "none";
  });
}
const todoTitles = document.querySelectorAll(".todo-title");
todoTitles.forEach((todoTitle) => {
  todoTitle.addEventListener("click", async () => {
    todoTitle.setAttribute("contenteditable", "true");
    todoTitle.focus();

    todoTitle.addEventListener("blur", async () => {
      let newTitle = todoTitle.innerText.trim();
      let id = todoTitle.dataset.id;

      let todo = todos.find((t) => t.id == id);
      if (todo) {
        todo.title = newTitle;
        localStorage.setItem("todos", JSON.stringify(todos));
      }
      await fetch(API.href, {
        method: "PUT",
        headers: { "Content-type": "application/json; charset=UTF-8" },
        body: JSON.stringify({ id: id, title: newTitle }),
      });
    });
  });
});
const form = document.querySelector(".add-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
});
const searchBox = document.querySelector(".search-box");
searchBox.addEventListener("input", () => {
  let searchTerm = searchBox.value.toLowerCase().trim();
  let filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm)
  );
  renderTodos(filteredTodos);
});
