import React from 'react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const meals = ['Breakfast', 'Lunch', 'Dinner']

export default function MealPlanPage({ recipes, mealPlan, onChange }) {
  return (
    <main className="page planner-page">
      <header className="page-header">
        <div><p className="eyebrow">This week</p><h1>Meal plan</h1></div>
      </header>

      {recipes.length === 0 ? (
        <div className="empty-state"><h2>No recipes available</h2><p>Add a recipe before planning meals.</p></div>
      ) : (
        <div className="week-grid">
          {days.map((day) => (
            <section className="day-card" key={day}>
              <h2>{day}</h2>
              {meals.map((meal) => {
                const key = `${day}-${meal}`
                const value = mealPlan[key] || ''
                return (
                  <label className="meal-slot" key={key}>
                    <span>{meal}</span>
                    <select value={value} onChange={(event) => onChange(key, event.target.value)}>
                      <option value="">Choose recipe</option>
                      {recipes.map((recipe) => <option key={recipe.id} value={recipe.id}>{recipe.title}</option>)}
                    </select>
                    {value && <button type="button" className="clear-meal" onClick={() => onChange(key, '')} aria-label={`Clear ${day} ${meal}`}>×</button>}
                  </label>
                )
              })}
            </section>
          ))}
        </div>
      )}
    </main>
  )
}
