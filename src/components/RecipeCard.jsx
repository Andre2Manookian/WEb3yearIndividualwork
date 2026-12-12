import React from 'react'

export default function RecipeCard({ recipe, onOpen }) {
  const ingredientCount = recipe.ingredients?.length || 0

  return (
    <article className="recipe-card">
      <button className="card-main" onClick={() => onOpen(recipe.id)}>
        <div className="card-accent" aria-hidden="true">{recipe.title.charAt(0)}</div>
        <div className="card-content">
          <h3>{recipe.title}</h3>
          <div className="card-meta">
            <span>{recipe.prepTime} min</span>
            <span>{recipe.baseServings} servings</span>
            <span>{ingredientCount} ingredients</span>
          </div>
        </div>
        <span className="card-arrow" aria-hidden="true">→</span>
      </button>
    </article>
  )
}
