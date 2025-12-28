import React, { useState, useEffect } from "react";
import HabitStats from "./HabitStats";

export default function HabitTracker() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Health");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setHabits([...habits, { id: Date.now(), text, completed: false, category, createdAt: new Date().toLocaleDateString() }]);
    setText("");
  };

  const filteredHabits = habits.filter(h => filter === "All" || h.category === filter);

  return (
    <div className="habit-container">
      <h1 className="gradient-text">My Daily Habits</h1>
      <HabitStats habits={habits} />
      <div className="filter-bar">
        {["All", "Health", "Work", "Personal"].map(cat => (
          <button key={cat} className={filter === cat ? "active-filter" : ""} onClick={() => setFilter(cat)}>{cat}</button>
        ))}
      </div>
      <form onSubmit={addHabit} className="input-group">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Walk 5km..." />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Health">🍏 Health</option>
          <option value="Work">💼 Work</option>
          <option value="Personal">🧘 Self</option>
        </select>
        <button type="submit" className="add-btn">+</button>
      </form>
      <ul className="habit-list">
        {filteredHabits.map(habit => (
          <li key={habit.id} className={`habit-item ${habit.completed ? 'is-done' : ''}`}>
            <div className="habit-content" onClick={() => setHabits(habits.map(h => h.id === habit.id ? {...h, completed: !h.completed} : h))}>
              <span className={`tag ${habit.category.toLowerCase()}`}>{habit.category}</span>
              <span className="habit-text">{habit.text}</span>
            </div>
            <button className="del-btn" onClick={() => setHabits(habits.filter(h => h.id !== habit.id))}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}