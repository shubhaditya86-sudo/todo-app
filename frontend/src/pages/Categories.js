import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [todos, setTodos] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addCategory = () => {
    if (!newCat.trim()) return;
    const colors = ["#f87171", "#fb923c", "#a78bfa", "#60a5fa", "#34d399"];
    const icons = ["📌", "⭐", "🎯", "🔖", "💡"];
    const idx = categories.length % colors.length;
    setCategories([...categories, {
      id: Date.now(), name: newCat, color: colors[idx],
      icon: icons[idx], count: 0
    }]);
    setNewCat("");
  };

  const deleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
    if (selectedCat?.id === id) setSelectedCat(null);
  };

  return (
    <div className="app">
        <div className="page-header">
          <h2>📁 Categories</h2>
          <p>Organize your tasks by category</p>
        </div>

        <div className="cat-add-box">
          <input
            type="text"
            placeholder="New category name..."
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
          />
          <button onClick={addCategory}>+ Add</button>
        </div>

        <div className="cat-grid">
          {categories.length === 0 && (
            <div className="empty" style={{ width: "100%", gridColumn: "1 / -1" }}>
              <span>📭 No categories yet! Create your first one above to start organizing.</span>
            </div>
          )}
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`cat-card ${selectedCat?.id === cat.id ? "selected" : ""}`}
              style={{ borderColor: cat.color }}
              onClick={() => setSelectedCat(selectedCat?.id === cat.id ? null : cat)}
            >
              <div className="cat-icon" style={{ background: cat.color + "22" }}>
                {cat.icon}
              </div>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <p>{todos.length} tasks</p>
              </div>
              <button className="cat-del" onClick={(e) => { e.stopPropagation(); deleteCategory(cat.id); }}>✕</button>
            </div>
          ))}
        </div>

        {selectedCat && (
          <div className="cat-tasks">
            <h3 style={{ color: selectedCat.color }}>{selectedCat.icon} {selectedCat.name} Tasks</h3>
            {todos.length === 0 ? (
              <p className="empty-text">No tasks yet!</p>
            ) : (
              todos.map((todo) => (
                <div key={todo._id} className={`cat-todo-item ${todo.completed ? "done" : ""}`}>
                  <span>{todo.completed ? "✅" : "⬜"}</span>
                  <span>{todo.title}</span>
                  <span className={`badge ${todo.priority}`}>{todo.priority}</span>
                </div>
              ))
            )}
          </div>
        )}
    </div>
  );
}

export default Categories;