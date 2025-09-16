import React, { useEffect, useState } from "react";
import axios from "axios";

const RecipeModal = ({ recipe, onClose }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`
      );
      setDetails(res.data.meals[0]);
    };
    fetchDetails();
  }, [recipe]);

  if (!details) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded max-w-lg w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-red-500 text-white px-2 rounded"
        >
          ✖
        </button>
        <img
          src={details.strMealThumb}
          alt={details.strMeal}
          className="w-full h-60 object-cover mb-4 rounded"
        />
        <h2 className="text-2xl font-bold mb-2">{details.strMeal}</h2>
        <p className="mb-4">{details.strInstructions}</p>
        <h3 className="font-semibold">Ingredients:</h3>
        <ul className="list-disc ml-6">
          {Array.from({ length: 20 }).map((_, i) => {
            const ing = details[`strIngredient${i + 1}`];
            const measure = details[`strMeasure${i + 1}`];
            return ing ? (
              <li key={i}>
                {ing} - {measure}
              </li>
            ) : null;
          })}
        </ul>
      </div>
    </div>
  );
};

export default RecipeModal;
