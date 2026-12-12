import React, { useState } from 'react'
import { isPositiveNumber } from '../utils/recipeMath'

const blankRecipe = {
  title: '',
  prepTime: '',
  baseServings: '',
  ingredients: [{ name: '', quantity: '', unit: '' }],
  steps: [''],
}

export default function RecipeForm({ recipe, onSave, onCancel }) {
  const [form, setForm] = useState(() => recipe ? {
    ...recipe,
    prepTime: String(recipe.prepTime),
    baseServings: String(recipe.baseServings),
    ingredients: recipe.ingredients.map((item) => ({ ...item, quantity: String(item.quantity) })),
  } : blankRecipe)
  const [error, setError] = useState('')

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function updateIngredient(index, field, value) {
    setForm((current) => ({
      ...current,
      ingredients: current.ingredients.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item),
    }))
  }

  function updateStep(index, value) {
    setForm((current) => ({
      ...current,
      steps: current.steps.map((step, stepIndex) => stepIndex === index ? value : step),
    }))
  }

  function submit(event) {
    event.preventDefault()

    if (!form.title.trim()) return setError('Please enter a recipe title.')
    if (!isPositiveNumber(form.prepTime)) return setError('Preparation time must be greater than zero.')
    if (!isPositiveNumber(form.baseServings)) return setError('Base servings must be greater than zero.')

    const ingredients = form.ingredients.filter((item) => item.name.trim())
    if (!ingredients.length) return setError('Add at least one ingredient.')
    if (ingredients.some((item) => !isPositiveNumber(item.quantity))) return setError('All ingredient quantities must be greater than zero.')

    const steps = form.steps.filter((step) => step.trim())
    if (!steps.length) return setError('Add at least one preparation step.')

    onSave({
      ...form,
      title: form.title.trim(),
      prepTime: Number(form.prepTime),
      baseServings: Number(form.baseServings),
      ingredients: ingredients.map((item) => ({ name: item.name.trim(), quantity: Number(item.quantity), unit: item.unit.trim() || 'item' })),
      steps,
    })
  }

  return (
    <form className="recipe-form" onSubmit={submit}>
      {error && <div className="form-error" role="alert">{error}</div>}

      <div className="form-grid">
        <label className="field field-wide">
          <span>Recipe title</span>
          <input value={form.title} onChange={(event) => setField('title', event.target.value)} placeholder="e.g. Lemon pasta" />
        </label>
        <label className="field">
          <span>Preparation time (minutes)</span>
          <input type="number" min="0.01" step="1" value={form.prepTime} onChange={(event) => setField('prepTime', event.target.value)} />
        </label>
        <label className="field">
          <span>Base servings</span>
          <input type="number" min="0.01" step="1" value={form.baseServings} onChange={(event) => setField('baseServings', event.target.value)} />
        </label>
      </div>

      <section className="form-section">
        <div className="section-heading">
          <h3>Ingredients</h3>
          <button type="button" className="text-button" onClick={() => setForm((current) => ({ ...current, ingredients: [...current.ingredients, { name: '', quantity: '', unit: '' }] }))}>+ Add ingredient</button>
        </div>
        <div className="ingredient-editor">
          {form.ingredients.map((item, index) => (
            <div className="ingredient-row" key={index}>
              <input aria-label="Ingredient name" placeholder="Name" value={item.name} onChange={(event) => updateIngredient(index, 'name', event.target.value)} />
              <input aria-label="Ingredient quantity" type="number" min="0.01" step="any" placeholder="Quantity" value={item.quantity} onChange={(event) => updateIngredient(index, 'quantity', event.target.value)} />
              <input aria-label="Ingredient unit" placeholder="Unit" value={item.unit} onChange={(event) => updateIngredient(index, 'unit', event.target.value)} />
              {form.ingredients.length > 1 && <button type="button" className="remove-button" onClick={() => setForm((current) => ({ ...current, ingredients: current.ingredients.filter((_, itemIndex) => itemIndex !== index) }))} aria-label="Remove ingredient">×</button>}
            </div>
          ))}
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading">
          <h3>Preparation steps</h3>
          <button type="button" className="text-button" onClick={() => setForm((current) => ({ ...current, steps: [...current.steps, ''] }))}>+ Add step</button>
        </div>
        <div className="step-editor">
          {form.steps.map((step, index) => (
            <div className="step-row" key={index}>
              <span>{index + 1}</span>
              <textarea value={step} onChange={(event) => updateStep(index, event.target.value)} placeholder="Describe this step" />
              {form.steps.length > 1 && <button type="button" className="remove-button" onClick={() => setForm((current) => ({ ...current, steps: current.steps.filter((_, stepIndex) => stepIndex !== index) }))} aria-label="Remove step">×</button>}
            </div>
          ))}
        </div>
      </section>

      <div className="form-actions">
        <button type="button" className="button secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="button primary">Save recipe</button>
      </div>
    </form>
  )
}
