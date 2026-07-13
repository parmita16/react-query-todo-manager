function TodoCard({
  todo,
  onDelete,
  onToggle,
  isDeleting,
  isUpdating,
}) {
  return (
    <div className="todo-card">
      <h3>{todo.title}</h3>

      <p>
        Status:
        {todo.completed ? (
          <span className="completed">
            ✅ Completed
          </span>
        ) : (
          <span className="pending">
            ⏳ Pending
          </span>
        )}
      </p>

      <div className="button-group">
        <button
          className="toggle-btn"
          onClick={() => onToggle(todo)}
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Toggle Status"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

export default TodoCard;