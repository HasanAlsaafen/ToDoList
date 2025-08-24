let todos;
const _API = new URL("https://jsonplaceholder.typicode.com/todos");
async function fetchTodo() {
  await fetch(_API.href)
    .then((res) => res.json())
    .then((data) => (todos = data))
    .catch((err) => console.error(err));
  console.log(todos);
}
fetchTodo();
