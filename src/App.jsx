import React, { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Create & Update
  const handleSubmit = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId
            ? { ...todo, text: input }
            : todo
        )
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: input,
      };

      setTodos([...todos, newTodo]);
    }

    setInput("");
  };

  // Edit
  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  // Delete
  const handleDelete = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  return (
    <div className="container">
      <h1>Todo List CRUD</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="เพิ่มงานที่ต้องทำ..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>

            <div>
              <button
                className="edit-btn"
                onClick={() => handleEdit(todo)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(todo.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;