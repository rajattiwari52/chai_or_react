import { useState } from "react";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItem1 from "./components/TodoItem1";
import "./App.css";

const initialTodos = [
  { id: "milk", name: "Buy Milk", date: "2023-04-10" },
  { id: "college", name: "Go to College", date: "2023-04-10" },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  function handleAddTodo(todoName, todoDate) {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), name: todoName, date: todoDate },
    ]);
  }

  function handleDeleteTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    );
  }

  return (
    <main className="todo-container">
      <AppName />
      <AddTodo onAdd={handleAddTodo} />
      <div className="items-container" aria-live="polite">
        {todos.map((todo) => (
          <TodoItem1
            key={todo.id}
            todo={todo}
            onDelete={() => handleDeleteTodo(todo.id)}
          />
        ))}
        {todos.length === 0 && (
          <p className="empty-state">No todos yet. Add one above.</p>
        )}
      </div>
    </main>
  );
}

export default App;