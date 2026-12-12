import React from 'react'

export default function Navbar({ page, onNavigate }) {
  const links = [
    ['recipes', 'Recipes'],
    ['planner', 'Weekly Plan'],
  ]

  return (
    <nav className="navbar">
      <button className="brand" onClick={() => onNavigate('recipes')} aria-label="Go to recipes">
        <span className="brand-mark">R</span>
        <span>Recipe Box</span>
      </button>
      <div className="nav-links">
        {links.map(([key, label]) => (
          <button
            key={key}
            className={page === key ? 'nav-link active' : 'nav-link'}
            onClick={() => onNavigate(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}
