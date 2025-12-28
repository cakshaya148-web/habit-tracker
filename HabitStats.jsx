import React from 'react';

export default function HabitStats({ habits }) {
  const total = habits.length;
  const completed = habits.filter(h => h.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="stats-container">
      <div className="stat-card blue"><span>{total}</span><p>Total</p></div>
      <div className="stat-card green"><span>{completed}</span><p>Done</p></div>
      <div className="stat-card purple"><span>{percentage}%</span><p>Goal</p></div>
    </div>
  );
}