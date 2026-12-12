import React, { useMemo, useState } from 'react'
import RecipeCard from '../components/RecipeCard'

export default function RecipeListPage({ recipes, onOpen, onAdd }) {
  const [search, setSearch] = useState('')
  const [maxTime, setMaxTime] = useState('all')

  const visibleRecipes = useMemo(() => {
    const term = search.trim().toLowerCase()
    return recipes.filter((recipe) => {
      const matchesIngredient = !term || recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(term))
      const matchesTime = maxTime === 'all' || recipe.prepTime <= Number(maxTime)
      return matchesIngredient && matchesTime
    })
  }, [recipes, search, maxTime])

  return (
    <main className="page recipe-list-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">My collection</p>
          <h1>Recipes</h1>
        </div>
        <button className="button primary" onClick={onAdd}>+ Add recipe</button>
      </header>

      <div className="filters">
        <label className="search-field">
          <span>Search ingredients</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try rice or basil" />
        </label>
        <label className="filter-field">
          <span>Prep time</span>
          <select value={maxTime} onChange={(event) => setMaxTime(event.target.value)}>
            <option value="all">All recipes</option>
            <option value="15">≤ 15 minutes</option>
            <option value="30">≤ 30 minutes</option>
            <option value="60">≤ 60 minutes</option>
          </select>
        </label>
      </div>

      {visibleRecipes.length ? (
        <div className="recipe-grid">
          {visibleRecipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} onOpen={onOpen} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No matching recipes</h2>
          <p>Try another ingredient or prep-time filter.</p>
        </div>
      )}
    </main>
  )
}
