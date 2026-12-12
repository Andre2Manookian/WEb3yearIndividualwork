import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import RecipeForm from './components/RecipeForm'
import RecipeListPage from './pages/RecipeListPage'
import RecipeDetailsPage from './pages/RecipeDetailsPage'
import MealPlanPage from './pages/MealPlanPage'
import { initialRecipes } from './data/initialRecipes'

function loadLocal(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [recipes, setRecipes] = useState(() => loadLocal('recipe-box-recipes', initialRecipes))
  const [mealPlan, setMealPlan] = useState(() => loadLocal('recipe-box-meal-plan', {}))
  const [page, setPage] = useState('recipes')
  const [selectedId, setSelectedId] = useState(null)
  const [createMode, setCreateMode] = useState(false)

  useEffect(() => localStorage.setItem('recipe-box-recipes', JSON.stringify(recipes)), [recipes])
  useEffect(() => localStorage.setItem('recipe-box-meal-plan', JSON.stringify(mealPlan)), [mealPlan])

  function navigate(nextPage) {
    setPage(nextPage)
    setSelectedId(null)
    setCreateMode(false)
  }

  function openRecipe(id) {
    setSelectedId(id)
  }

  function createRecipe(recipe) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setRecipes((current) => [...current, { ...recipe, id }])
    setCreateMode(false)
  }

  function updateRecipe(id, recipe) {
    setRecipes((current) => current.map((item) => item.id === id ? { ...recipe, id } : item))
  }

  function deleteRecipe(id) {
    if (!window.confirm('Delete this recipe?')) return
    setRecipes((current) => current.filter((recipe) => recipe.id !== id))
    setMealPlan((current) => Object.fromEntries(Object.entries(current).filter(([, recipeId]) => recipeId !== id)))
    setSelectedId(null)
  }

  function changeMeal(key, recipeId) {
    setMealPlan((current) => ({ ...current, [key]: recipeId }))
  }

  const selectedRecipe = recipes.find((recipe) => recipe.id === selectedId)

  return (
    <div className="app-shell">
      <Navbar page={page} onNavigate={navigate} />
      {page === 'recipes' && !selectedId && !createMode && (
        <RecipeListPage recipes={recipes} onOpen={openRecipe} onAdd={() => setCreateMode(true)} />
      )}
      {page === 'recipes' && createMode && (
        <main className="page details-page">
          <button className="back-button" onClick={() => setCreateMode(false)}>← All recipes</button>
          <header className="page-header"><div><p className="eyebrow">New recipe</p><h1>Add a recipe</h1></div></header>
          <RecipeForm onSave={createRecipe} onCancel={() => setCreateMode(false)} />
        </main>
      )}
      {page === 'recipes' && selectedRecipe && (
        <RecipeDetailsPage recipe={selectedRecipe} onBack={() => setSelectedId(null)} onSave={updateRecipe} onDelete={deleteRecipe} />
      )}
      {page === 'planner' && (
        <MealPlanPage recipes={recipes} mealPlan={mealPlan} onChange={changeMeal} />
      )}
    </div>
  )
}
