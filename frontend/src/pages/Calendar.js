import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Calendar() {
  const [todos, setTodos] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/todos").then((r) => setTodos(r.data));
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("en", { month: "long", year: "numeric" });

  const getTodosForDay = (day) => {
    return todos.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate);
      return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
    });
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (day) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const selectedTodos = selectedDay ? getTodosForDay(selectedDay) : [];

  return (
    <div className="app">
        <div className="page-header">
          <h2>🗓️ Calendar</h2>
          <p>Tasks by due date</p>
        </div>

        <div className="calendar-box">
          <div className="cal-header">
            <button onClick={prevMonth}>‹</button>
            <h3>{monthName}</h3>
            <button onClick={nextMonth}>›</button>
          </div>

          <div className="cal-weekdays">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="cal-weekday">{d}</div>
            ))}
          </div>

          <div className="cal-grid">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="cal-day empty" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const dayTodos = getTodosForDay(day);
              return (
                <div
                  key={day}
                  className={`cal-day ${isToday(day) ? "today" : ""} ${selectedDay === day ? "selected" : ""} ${dayTodos.length > 0 ? "has-tasks" : ""}`}
                  onClick={() => setSelectedDay(selectedDay === day ? null : day)}
                >
                  <span className="cal-day-num">{day}</span>
                  {dayTodos.length > 0 && (
                    <div className="cal-dots">
                      {dayTodos.slice(0, 3).map((t, i) => (
                        <span key={i} className={`cal-dot ${t.priority}`} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {selectedDay && (
          <div className="cal-tasks-box">
            <h3>📅 Tasks on {monthName.split(" ")[0]} {selectedDay}</h3>
            {selectedTodos.length === 0 ? (
              <p className="empty-text">No tasks due this day!</p>
            ) : (
              selectedTodos.map((t) => (
                <div key={t._id} className={`cal-task-item ${t.completed ? "done" : ""} priority-${t.priority}`}>
                  <span>{t.completed ? "✅" : "⬜"}</span>
                  <span className="cal-task-title">{t.title}</span>
                  <span className={`badge ${t.priority}`}>{t.priority}</span>
                </div>
              ))
            )}
          </div>
        )}
    </div>
  );
}

export default Calendar;