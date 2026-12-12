import React, { useEffect, useState } from 'react'
import RecipeForm from '../components/RecipeForm'
import { isPositiveNumber, scaleQuantity } from '../utils/recipeMath'

export default function RecipeDetailsPage({ recipe, onBack, onSave, onDelete }) {
  const [targetServings, setTargetServings] = useState(String(recipe?.baseServings || 1))
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    setTargetServings(String(recipe?.baseServings || 1))
    setEditing(false)
  }, [recipe])

  if (!recipe) return null

  function adjust(change) {
    const current = Number(targetServings)
    if (!isPositiveNumber(targetServings)) {
      setTargetServings(String(recipe.baseServings))
      return
    }
    setTargetServings(String(Math.max(1, current + change)))
  }

  function changeTarget(value) {
    setTargetServings(value)
  }

  function save(updated) {
    onSave(recipe.id, updated)
    setEditing(false)
  }

  if (editing) {
    return (
      <main className="page details-page">
        <button className="back-button" onClick={() => setEditing(false)}>← Back to recipe</button>
        <header className="page-header"><div><p className="eyebrow">Edit recipe</p><h1>{recipe.title}</h1></div></header>
        <RecipeForm recipe={recipe} onSave={save} onCancel={() => setEditing(false)} />
      </main>
    )
  }

  const validTarget = isPositiveNumber(targetServings)

  return (
    <main className="page details-page">
      <button className="back-button" onClick={onBack}>← All recipes</button>
      <header className="details-header">
        <div>
          <p className="eyebrow">Recipe details</p>
          <h1>{recipe.title}</h1>
          <div className="details-meta"><span>{recipe.prepTime} min prep</span><span>{recipe.baseServings} base servings</span></div>
        </div>
        <div className="details-actions">
          <button className="button secondary" onClick={() => setEditing(true)}>Edit</button>
          <button className="button danger" onClick={() => onDelete(recipe.id)}>Delete</button>
        </div>
      </header>

      <div className="details-layout">
        <section className="panel ingredients-panel">
          <div className="serving-header">
            <h2>Ingredients</h2>
            <div className="serving-control">
              <button onClick={() => adjust(-1)} aria-label="Decrease servings">−</button>
              <label>
                <span>Servings</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={targetServings}
                  onChange={(event) => changeTarget(event.target.value)}
                  onBlur={() => { if (!isPositiveNumber(targetServings)) setTargetServings(String(recipe.baseServings)) }}
                />
              </label>
              <button onClick={() => adjust(1)} aria-label="Increase servings">+</button>
            </div>
          </div>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${ingredient.name}-${index}`}>
                <span className="ingredient-name">{ingredient.name}</span>
                <strong>{validTarget ? scaleQuantity(ingredient.quantity, recipe.baseServings, targetServings) : '—'} {ingredient.unit}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel steps-panel">
          <h2>Preparation</h2>
          <ol className="steps-list">
            {recipe.steps.map((step, index) => (
              <li key={index}><span>{index + 1}</span><p>{step}</p></li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  )
}
