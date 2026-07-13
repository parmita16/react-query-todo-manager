import { useState } from "react";

function AddTodo({ onAddTodo, isPending }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    onAddTodo({
      title,
      completed: false,
    });

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Enter a new todo..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Adding..." : "Add Todo"}
      </button>
    </form>
  );
}

export default AddTodo;