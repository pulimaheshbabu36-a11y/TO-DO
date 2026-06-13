const API_URL = "http://localhost:5000/api/todos";

async function getTodos() {
  const response = await fetch(API_URL);
  const todos = await response.json();

  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${todo.task}
      <button onclick="deleteTodo(${todo.id})">Delete</button>
    `;

    todoList.appendChild(li);
  });
}

async function addTodo() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ task })
  });

  taskInput.value = "";
  getTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  getTodos();
}

getTodos();