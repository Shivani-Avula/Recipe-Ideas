import React, { useState } from 'react';
import './App.css';

function App() {
  const [ingredient, setIngredient] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Fetch recipes by ingredient
  const fetchRecipes = async () => {
    if (!ingredient) {
      setError('Please enter an ingredient!');
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError('');
    setSelectedRecipe(null);

    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
      const data = await res.json();

      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError('No recipes found!');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch recipe details by id
  const fetchRecipeDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      if (data.meals) {
        setSelectedRecipe(data.meals[0]);
      }
    } catch (err) {
      setError('Could not fetch recipe details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">🍴 RecipeMaster</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#search">Search</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <div className="container">
        <h1>Find Recipes by Ingredient</h1>

        {/* Input */}
        <div id="search" className="input-group">
          <input
            type="text"
            placeholder="Enter ingredient"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
          />
          <button onClick={fetchRecipes}>Search</button>
        </div>

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Loading */}
        {loading && <p className="loading">Loading...</p>}

        {/* Recipe Details */}
        {selectedRecipe && (
          <div className="recipe-details">
            <h2>{selectedRecipe.strMeal}</h2>
            <img src={selectedRecipe.strMealThumb} alt={selectedRecipe.strMeal} />
            <h3>Instructions:</h3>
            <ul>
              {selectedRecipe.strInstructions
                .split('. ')
                .filter(step => step.trim() !== '')
                .map((step, index) => (
                  <li key={index}>{step.trim()}.</li>
                ))}
            </ul>
            <button onClick={() => setSelectedRecipe(null)}>Back to results</button>
          </div>
        )}

        {/* Recipes Grid */}
        {!selectedRecipe && (
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <div
                key={recipe.idMeal}
                className="recipe-card"
                onClick={() => fetchRecipeDetails(recipe.idMeal)}
              >
                <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                <h2>{recipe.strMeal}</h2>
              </div>
            ))}
          </div>
        )}
        {/* About Section */}
<div id="about" className="about-section">
  <h2>About RecipeMaster</h2>
  <p>
    RecipeMaster is your smart cooking companion. Just enter an ingredient,
    and discover delicious recipes instantly. 
  </p>
  <p className="credits">
    Made with ❤ by Shivani Naidu
  </p>
</div>

      </div>
    </>
  );
}

export default App;

