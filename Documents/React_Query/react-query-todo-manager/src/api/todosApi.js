export async function fetchTodos() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=10"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  return response.json();
}
export async function addTodo(newTodo) {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTodo),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to add todo");
  }

  return response.json();
}
export async function deleteTodo(id) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

  return true;
}
export async function updateTodo(todo) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !todo.completed,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  return response.json();
}