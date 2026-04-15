import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [openCommentId, setOpenCommentId] = useState(null);
  const [newComment, setNewComment] = useState("");
  const user = localStorage.getItem("userName");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodos();
    requestNotificationPermission();
  }, []);

  const requestNotificationPermission = () => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      todos.forEach((todo) => {
        if (!todo.completed && todo.dueDate) {
          const due = new Date(todo.dueDate);
          const now = new Date();
          const diff = due - now;
          if (diff > 0 && diff < 60 * 60 * 1000) {
            if (Notification.permission === "granted") {
              new Notification("⏰ TaskFlow Reminder", {
                body: `"${todo.title}" is due soon!`,
              });
            }
          }
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [todos]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    try {
      const res = await axios.post("http://localhost:5000/api/todos", {
        title,
        priority,
        dueDate: dueDate || null,
      });
      setTodos([res.data, ...todos]);
      setTitle("");
      setDueDate("");
    } catch (err) {
      console.error(err);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/todos/${todo._id}`,
        { completed: !todo.completed }
      );
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const saveEdit = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/todos/${id}`, {
        title: editTitle,
        dueDate: editDueDate || null,
      });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      setEditId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const addComment = async (todo) => {
    if (!newComment.trim()) return;
    try {
      const updatedComments = [...(todo.comments || []), newComment];
      const res = await axios.put(
        `http://localhost:5000/api/todos/${todo._id}`,
        { comments: updatedComments }
      );
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
      setNewComment("");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteComment = async (todo, index) => {
    try {
      const updatedComments = todo.comments.filter((_, i) => i !== index);
      const res = await axios.put(
        `http://localhost:5000/api/todos/${todo._id}`,
        { comments: updatedComments }
      );
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const isOverdue = (date) => {
    if (!date) return false;
    return new Date(date) < new Date();
  };

  const overdueCount = todos.filter((t) => !t.completed && isOverdue(t.dueDate)).length;

  const filtered = todos
    .filter((t) => {
      if (filter === "active") return !t.completed;
      if (filter === "completed") return t.completed;
      if (filter === "overdue") return !t.completed && isOverdue(t.dueDate);
      return true;
    })
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div>
            <h1>✅ TaskFlow</h1>
            <p>Stay organized, stay productive</p>
          </div>
          <div className="user-info">
            <span>👋 {user}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {/* Reminder Banner */}
        {overdueCount > 0 && (
          <div className="reminder-banner" onClick={() => setFilter("overdue")}>
            <span>⚠️ Heads up! You have {overdueCount} delayed task{overdueCount > 1 ? "s" : ""}! Click here to handle them.</span>
          </div>
        )}

        {/* Search */}
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-search" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Add Task */}
        <div className="input-box">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="date-input"
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
          <button onClick={addTodo}>Add</button>
        </div>

        {/* Filters */}
        <div className="filters">
          {["all", "active", "completed", "overdue"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="stats">
          <span>Total: {todos.length}</span>
          <span>Active: {todos.filter((t) => !t.completed).length}</span>
          <span>Done: {todos.filter((t) => t.completed).length}</span>
          <span>Overdue: {todos.filter((t) => !t.completed && isOverdue(t.dueDate)).length}</span>
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          {filtered.length === 0 && (
            <div className="empty">No tasks found! 🎉</div>
          )}
          {filtered.map((todo) => (
            <li
              key={todo._id}
              className={`todo-item ${todo.completed ? "done" : ""} priority-${todo.priority}`}
            >
              {editId === todo._id ? (
                <div className="edit-mode">
                  <input
                    className="edit-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit(todo._id)}
                    autoFocus
                  />
                  <input
                    type="date"
                    className="date-input"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                  />
                  <button className="save-btn" onClick={() => saveEdit(todo._id)}>💾</button>
                  <button className="cancel-btn" onClick={() => setEditId(null)}>✕</button>
                </div>
              ) : (
                <>
                  <div className="todo-main">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo)}
                    />
                    <div className="todo-info">
                      <span className="todo-title">{todo.title}</span>
                      {todo.dueDate && (
                        <span className={`due-date ${isOverdue(todo.dueDate) && !todo.completed ? "overdue" : ""}`}>
                          📅 {new Date(todo.dueDate).toLocaleDateString()}
                          {isOverdue(todo.dueDate) && !todo.completed ? " ⚠️ Overdue" : ""}
                        </span>
                      )}
                    </div>
                    <span className={`badge ${todo.priority}`}>{todo.priority}</span>
                    <button
                      className="comment-btn"
                      onClick={() =>
                        setOpenCommentId(openCommentId === todo._id ? null : todo._id)
                      }
                    >
                      💬 {todo.comments?.length || 0}
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => {
                        setEditId(todo._id);
                        setEditTitle(todo.title);
                        setEditDueDate(
                          todo.dueDate ? todo.dueDate.split("T")[0] : ""
                        );
                      }}
                    >
                      ✏️
                    </button>
                    <button className="del-btn" onClick={() => deleteTodo(todo._id)}>
                      🗑️
                    </button>
                  </div>

                  {/* Comments */}
                  {openCommentId === todo._id && (
                    <div className="comments-section">
                      {todo.comments?.length === 0 && (
                        <p className="no-comments">No comments yet...</p>
                      )}
                      {todo.comments?.map((c, i) => (
                        <div key={i} className="comment-item">
                          <span>💬 {c}</span>
                          <button onClick={() => deleteComment(todo, i)}>✕</button>
                        </div>
                      ))}
                      <div className="comment-input">
                        <input
                          type="text"
                          placeholder="Add a comment..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && addComment(todo)}
                        />
                        <button onClick={() => addComment(todo)}>Add</button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;