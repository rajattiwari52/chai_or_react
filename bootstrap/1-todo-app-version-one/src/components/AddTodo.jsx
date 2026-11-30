import { useState } from "react";

function AddTodo({ onAdd }) {
  const [todoName, setTodoName] = useState("");
  const [todoDate, setTodoDate] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = todoName.trim();

    if (!trimmedName) {
      return;
    }

    onAdd(trimmedName, todoDate);
    setTodoName("");
    setTodoDate("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="form-control"
        type="text"
        placeholder="Enter Todo Here"
        aria-label="Todo name"
        value={todoName}
        onChange={(event) => setTodoName(event.target.value)}
        required
      />
      <input
        className="form-control"
        type="date"
        aria-label="Due date"
        value={todoDate}
        onChange={(event) => setTodoDate(event.target.value)}
      />
      <button type="submit" className="btn btn-success kg-button">
        Add
      </button>
    </form>
  );
}

export default AddTodo;