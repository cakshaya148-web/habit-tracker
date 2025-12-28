import React from 'react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: '🏠 Dashboard' },
    { id: 'habits', label: '✅ My Habits' },
    { id: 'stats', label: '📈 Analytics' }
  ];

  return (
    <nav className="sidebar">
      <div className="logo">HabitHero</div>
      <ul className="nav-links">
        {menuItems.map(item => (
          <li 
            key={item.id} 
            className={activeTab === item.id ? 'active' : ''}
            onClick={() => setActiveTab(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </nav>
  );
}