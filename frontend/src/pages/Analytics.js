import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import "../App.css";

function Analytics() {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/todos").then((r) => setTodos(r.data));
  }, []);

  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const active = total - done;
  const overdue = todos.filter((t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length;

  const priorityData = [
    { name: "High", value: todos.filter((t) => t.priority === "high").length, color: "#f87171" },
    { name: "Medium", value: todos.filter((t) => t.priority === "medium").length, color: "#fbbf24" },
    { name: "Low", value: todos.filter((t) => t.priority === "low").length, color: "#34d399" },
  ];

  const statusData = [
    { name: "Completed", value: done, color: "#a78bfa" },
    { name: "Active", value: active, color: "#60a5fa" },
    { name: "Overdue", value: overdue, color: "#f87171" },
  ];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const label = d.toLocaleDateString("en", { weekday: "short" });
    const count = todos.filter((t) => {
      const created = new Date(t.createdAt);
      return created.toDateString() === d.toDateString();
    }).length;
    return { name: label, tasks: count };
  });

  return (
    <div className="app">
        <div className="page-header">
          <h2>📊 Analytics</h2>
          <p>Your productivity overview</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card purple">
            <div className="stat-num">{total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card green">
            <div className="stat-num">{done}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-num">{active}</div>
            <div className="stat-label">Active</div>
          </div>
          <div className="stat-card red">
            <div className="stat-num">{overdue}</div>
            <div className="stat-label">Overdue</div>
          </div>
        </div>

        <div className="chart-row">
          <div className="chart-box">
            <h3>Tasks This Week</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={last7Days}>
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ background: "#1c1c28", border: "none", borderRadius: "10px", color: "#fff" }} />
                <Bar dataKey="tasks" fill="#a78bfa" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <h3>By Priority</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={priorityData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                  {priorityData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "#1c1c28", border: "none", borderRadius: "10px", color: "#fff" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend">
              {priorityData.map((d) => (
                <span key={d.name}><span style={{ color: d.color }}>●</span> {d.name}: {d.value}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="completion-box">
          <h3>Completion Rate</h3>
          <div className="completion-bar-bg">
            <div className="completion-bar-fill" style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} />
          </div>
          <p>{total ? Math.round((done / total) * 100) : 0}% tasks completed</p>
        </div>
    </div>
  );
}

export default Analytics;