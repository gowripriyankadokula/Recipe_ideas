import React, { useState } from "react";
import axios from "axios";
import RecipeCard from "./RecipeCard";
import RecipeModal from "./RecipeModal";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const searchRecipes = async () => {
    if (!ingredient) return;
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      setRecipes(response.data.meals || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  const getRandomRecipe = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      setSelectedRecipe(response.data.meals[0]);
    } catch (error) {
      console.error("Error fetching random recipe:", error);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">🍳 Recipe Ideas</h1>

      {/* Search Section */}
      <div className="flex gap-2 mb-6 justify-center">
        <input
          type="text"
          placeholder="Enter an ingredient (e.g., chicken)"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          className="border p-2 rounded w-1/2"
        />
        <button
          onClick={searchRecipes}
          className="bg-green-500 text-white px-4 rounded"
        >
          Search
        </button>
        <button
          onClick={getRandomRecipe}
          className="bg-yellow-500 text-white px-4 rounded"
        >
          Surprise Me
        </button>
      </div>

      {/* Recipe Results */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            onClick={() => setSelectedRecipe(recipe)}
          />
        ))}
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}

export default App;
