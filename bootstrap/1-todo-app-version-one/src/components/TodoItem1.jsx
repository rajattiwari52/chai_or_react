function TodoItem1({ todo, onDelete }) {
  return (
    <div className="todo-item">
      <span>{todo.name}</span>
      <span className="todo-date">{todo.date || "No due date"}</span>
      <button
        type="button"
        className="btn btn-danger kg-button"
        onClick={onDelete}
        aria-label={`Delete ${todo.name}`}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem1;