import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [view, setView] = useState("dashboard");
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
  const [streak, setStreak] = useState(0);
  const [completedDays, setCompletedDays] = useState({});

  const today = new Date();
  const todayStr = today.toDateString();

  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    const savedStreak = JSON.parse(localStorage.getItem("streak")) || 0;
    const savedDays = JSON.parse(localStorage.getItem("completedDays")) || {};
    const lastDate = localStorage.getItem("lastDate");

    setHabits(savedHabits);
    setCompletedDays(savedDays);
    setStreak(Number(savedStreak));

   
    if (lastDate !== todayStr) {
      const resetHabits = savedHabits.map(h => ({ ...h, completed: false }));
      setHabits(resetHabits);
      localStorage.setItem("habits", JSON.stringify(resetHabits));
      localStorage.setItem("lastDate", todayStr);
    }
  }, [todayStr]);

  
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));

   
    const completedToday = habits.filter(h => h.completed).map(h => h.name);

    if (completedToday.length > 0) {
      setCompletedDays(prev => {
        const updated = { ...prev, [todayStr]: completedToday };
        localStorage.setItem("completedDays", JSON.stringify(updated));
        return updated;
      });
    }

   
    const allDone = habits.length > 0 && habits.every(h => h.completed);
    const lastCompletedDate = localStorage.getItem("lastCompletedDate");

    if (allDone && lastCompletedDate !== todayStr) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem("streak", newStreak);
      localStorage.setItem("lastCompletedDate", todayStr);
    }
  }, [habits, todayStr]);

 
  const addHabit = () => {
    if (!habit.trim()) return;
    setHabits([...habits, { id: Date.now(), name: habit, completed: false }]);
    setHabit("");
  };

  const toggleHabit = id => {
    setHabits(habits.map(h => 
      h.id === id ? { ...h, completed: !h.completed } : h
    ));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const progress = habits.length ? Math.round((habits.filter(h => h.completed).length / habits.length) * 100) : 0;

  
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = new Date(year, month, d).toDateString();
    cells.push({ day: d, dateStr: dateStr, isToday: dateStr === todayStr });
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Habit Tracker</h2>
        <button className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}>Dashboard</button>
        <button className={view === "calendar" ? "active" : ""} onClick={() => setView("calendar")}>Calendar</button>
        <div className="streak">🔥 {streak} day streak</div>
      </aside>

      {view === "dashboard" && (
        <main className="main">
          <h1>Today</h1>
          <div className="input">
            <input value={habit} onChange={e => setHabit(e.target.value)} placeholder="Add habit..." onKeyPress={e => e.key === 'Enter' && addHabit()} />
            <button onClick={addHabit}>Add</button>
          </div>
          <ul className="habits">
            {habits.map(h => (
              <li key={h.id} className={h.completed ? "done" : ""}>
                <span onClick={() => toggleHabit(h.id)}>{h.name}</span>
                <button className="delete-btn" onClick={() => deleteHabit(h.id)}>×</button>
              </li>
            ))}
          </ul>
          <div className="progress">
            <div className="bar"><div style={{ width: `${progress}%` }} /></div>
            <p>{progress}% completed</p>
          </div>
        </main>
      )}

      {view === "calendar" && (
        <main className="calendar">
          <h1>{today.toLocaleString("default", { month: "long" })} {year}</h1>
          <div className="weekdays">
            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid">
            {cells.map((c, i) => (
              <div key={i} className={`cell ${c?.isToday ? "today" : ""}`}>
                <span className="day-num">{c?.day || ""}</span>
                <div className="cell-habits">
                  {completedDays[c?.dateStr]?.map((name, idx) => (
                    <div key={idx} className="habit-tag">{name}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}