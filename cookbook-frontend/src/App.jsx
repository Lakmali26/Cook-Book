
import { useState, useEffect } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [matchingRecipes, setMatchingRecipes] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [maxCookingTime, setMaxCookingTime] = useState("any");

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


// Get recipes from the backend API
useEffect(() => {
  async function fetchRecipes() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/recipes");

      if (!response.ok) {
        throw new Error("Unable to retrieve recipes from the server.");
      }

      const data = await response.json();
      setRecipes(data);

    } catch (error) {
      setError(
        "Unable to load recipes. Please check your internet connection or try again later."
      );
      console.error("Error fetching recipes:", error);

    } finally {
      setLoading(false);
    }
  }

  fetchRecipes();
}, []);


// Ingredients users can select
const availableIngredients = [
  "Eggs",
  "Tomato",
  "Onion",
  "Potato",
  "Cheese",
  "Chicken",
  "Pasta",
  "Lettuce",
  "Bread"
];

  // Select or unselect an ingredient
  function selectIngredient(ingredient) {
    if (ingredients.includes(ingredient)) {
      setIngredients(
        ingredients.filter((item) => item !== ingredient)
      );
    } else {
      setIngredients([...ingredients, ingredient]);
    }

    setHasSearched(false);
  }

  
// Find recipes using the backend matching API
async function findRecipes() {
  if (ingredients.length === 0) {
    alert("Please select at least one ingredient.");
    return;
  }

  try {
    setError("");

    const response = await fetch(
      "http://localhost:5000/api/recipes/match",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ingredients,
          maxCookingTime
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to find matching recipes.");
    }

    const results = await response.json();

    setMatchingRecipes(results);
    setHasSearched(true);

  } catch (error) {
    console.error("Error finding recipes:", error);

    setError("Could not find recipes. Please check the backend server.");
    setHasSearched(false);
  }
}



  // Add missing ingredients to shopping list
  function addToShoppingList(missingIngredients) {
    const newIngredients = missingIngredients.filter(
      (item) => !shoppingList.includes(item)
    );

    setShoppingList([...shoppingList, ...newIngredients]);

    alert("Missing ingredients added to your shopping list!");
  }

  // Remove an ingredient from shopping list
  function removeFromShoppingList(ingredient) {
    setShoppingList(
      shoppingList.filter((item) => item !== ingredient)
    );
  }

  return (
    <div className="min-h-screen bg-green-50">

      {/* Navigation bar */}
      <nav className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-700">
          Cook Book
        </h1>

        <div className="space-x-6 text-gray-600">
  <a href="#home" className="hover:text-green-700">Home</a>
  <a href="#recipes" className="hover:text-green-700">Recipes</a>
  <a href="#shopping-list" className="hover:text-green-700">Shopping List</a>
</div>
      </nav>

      {/* Welcome section */}
      <section id="home" className="text-center py-16 px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          What Can You Cook Today?
        </h2>

        <p className="text-gray-600 text-lg">
          Find delicious recipes using the ingredients you already have at home.
        </p>
      </section>

 
      {/* Ingredient selection */}
     <section id="recipes" className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 mx-6">

        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Select Your Ingredients
        </h3>

        <p className="text-gray-500 mb-6">
          Choose the ingredients available in your kitchen.
        </p>

        {/* Ingredient buttons */}
        <div className="flex flex-wrap gap-3">
          {availableIngredients.map((ingredient) => (
            <button
              key={ingredient}
              onClick={() => selectIngredient(ingredient)}
              className={`px-5 py-3 rounded-full border font-medium transition ${
                ingredients.includes(ingredient)
                  ? "bg-green-600 text-white border-green-600 shadow-sm"
                  : "bg-green-50 text-gray-700 border-green-200 hover:bg-green-100"
              }`}
            >
              {ingredients.includes(ingredient) ? "✓ " : "+ "}
              {ingredient}
            </button>
          ))}
        </div>

        {/* Selected ingredients count */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <p className="text-green-800 font-medium">
            Selected ingredients: {ingredients.length}
          </p>

          <p className="text-sm text-gray-600 mt-1">
            {ingredients.length === 0
              ? "No ingredients selected yet."
              : ingredients.join(", ")}
          </p>
        </div>

        {/* Cooking time filter */}
        <div className="mt-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Maximum Cooking Time
          </label>

          <select
            value={maxCookingTime}
            onChange={(event) => setMaxCookingTime(event.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="any">Any cooking time</option>
            <option value="15">15 minutes or less</option>
            <option value="20">20 minutes or less</option>
            <option value="30">30 minutes or less</option>
          </select>
        </div>

        {/* Find recipes button */}
        <button
          onClick={findRecipes}
          disabled={loading}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
        >
          Find Recipes
        </button>

      </section>



      {/* Recipe matching results */}
      <section className="max-w-3xl mx-auto px-6 py-10">

        {loading && (
          <p className="text-center text-gray-600">
            Loading recipes...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && hasSearched && (
          <>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Recipe Suggestions
            </h3>

            {matchingRecipes.length === 0 ? (
              <p className="text-gray-600 bg-white p-5 rounded-xl shadow-sm">
                No matching recipes found. Try selecting different ingredients
                or choosing a longer cooking time.
              </p>
            ) : (
              <div className="space-y-6">

                {matchingRecipes.map((recipe) => (
                  <div
                    key={recipe._id}
                    className="bg-white rounded-2xl shadow-md p-6 border border-green-100"
                  >

                    {/* Recipe name and match percentage */}
                    <div className="flex justify-between items-center gap-3 mb-4">

                      <h4 className="text-xl font-bold text-gray-800">
                        {recipe.name}
                      </h4>

                      <span className="bg-green-100 text-green-700 font-bold px-3 py-2 rounded-lg">
                        {recipe.matchPercentage}% Match
                      </span>

                    </div>

                    {/* Cooking time */}
                    <p className="text-gray-600 mb-4">
                      Cooking time: {recipe.cookingTime} minutes
                    </p>
                    {/* Cooking instructions */}
{recipe.instructions && recipe.instructions.length > 0 && (
  <div className="bg-green-50 p-4 rounded-lg mb-5">

    <p className="font-semibold text-green-800 mb-2">
      Cooking Instructions
    </p>

    <ol className="list-decimal list-inside space-y-2 text-gray-700">
      {recipe.instructions.map((instruction, index) => (
        <li key={index}>
          {instruction}
        </li>
      ))}
    </ol>

  </div>
)}

                    {/* Match percentage bar */}
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-5">

                      <div
                        className="bg-green-600 h-3 rounded-full"
                        style={{ width: `${recipe.matchPercentage}%` }}
                      ></div>

                    </div>

                    {/* Available ingredients */}
                    <div className="bg-green-50 p-4 rounded-lg mb-3">

                      <p className="font-semibold text-green-800 mb-1">
                        Available Ingredients
                      </p>

                      <p className="text-gray-700">
                        {recipe.matchedIngredients.join(", ")}
                      </p>

                    </div>

                    {/* Missing ingredients */}
                    <div className="bg-orange-50 p-4 rounded-lg mb-5">

                      <p className="font-semibold text-orange-800 mb-1">
                        Missing Ingredients
                      </p>

                      <p className="text-gray-700">
                        {recipe.missingIngredients.length === 0
                          ? "None"
                          : recipe.missingIngredients.join(", ")}
                      </p>

                    </div>

                    {/* Shopping list button */}
                    <button
                      onClick={() =>
                        addToShoppingList(recipe.missingIngredients)
                      }
                      disabled={recipe.missingIngredients.length === 0}
                      className="w-full bg-green-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
                    >
                      Add Missing Ingredients to Shopping List
                    </button>

                  </div>
                ))}

              </div>
            )}
          </>
        )}

      </section>



      {/* Shopping list */}
      <section id="shopping-list" className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 mx-6 mb-12">

        {/* Shopping list heading */}
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          My Shopping List
        </h3>

        <p className="text-gray-500 mb-6">
          Ingredients you need to buy.
        </p>

        {/* Shopping list items */}
        {shoppingList.length === 0 ? (
          <div className="bg-green-50 rounded-lg p-5 text-center">
            <p className="text-gray-600">
              Your shopping list is empty.
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Add missing ingredients from your recipe suggestions.
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {shoppingList.map((ingredient) => (
              <div
                key={ingredient}
                className="flex justify-between items-center bg-green-50 rounded-lg p-4"
              >

                <span className="text-gray-700 font-medium">
                  {ingredient}
                </span>

                <button
                  onClick={() => removeFromShoppingList(ingredient)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Remove
                </button>

              </div>
            ))}

          </div>
        )}

        {/* Total items */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-green-700 font-semibold">
            Total items: {shoppingList.length}
          </p>
        </div>

      </section>


      {/* Footer */}
      <footer className="text-center py-8 text-gray-500">
        <p>Cook Book - Find recipes with what you have!</p>
      </footer>

    </div>
  );
}

export default App;



