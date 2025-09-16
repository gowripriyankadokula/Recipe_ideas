import React from "react";

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div
      className="border p-2 rounded shadow hover:shadow-lg transition cursor-pointer"
      onClick={onClick}
    >
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-40 object-cover mb-2 rounded"
      />
      <h2 className="font-semibold text-lg text-center">{recipe.strMeal}</h2>
    </div>
  );
};

export default RecipeCard;
