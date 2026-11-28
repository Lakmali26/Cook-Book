
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import ShoppingList from "./pages/ShoppingList";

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
      <nav className="bg-white shadow-sm px-3 sm:px-8 py-5 flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-2xl font-bold text-green-700">
          Cook Book
        </h1>

        <div className="flex items-center gap-3 sm:gap-6 text-gray-600 text-sm sm:text-base whitespace-nowrap">
  <Link to="/" className="hover:text-green-700">Home</Link>
  <Link to="/recipes" className="hover:text-green-700">Recipes</Link>
  <Link to="/shopping-list" className="hover:text-green-700">Shopping List</Link>
</div>
      </nav>

{/* Page navigation using React Router */}
<Routes>

  {/* Home page */}
  <Route path="/" element={<Home />} />

  {/* Recipes page */}
  <Route
    path="/recipes"
    element={
      <Recipes
        availableIngredients={availableIngredients}
        ingredients={ingredients}
        selectIngredient={selectIngredient}
        maxCookingTime={maxCookingTime}
        setMaxCookingTime={setMaxCookingTime}
        findRecipes={findRecipes}
        loading={loading}
        error={error}
        hasSearched={hasSearched}
        matchingRecipes={matchingRecipes}
        addToShoppingList={addToShoppingList}
      />
    }
  />

  {/* Shopping List page */}
  <Route
    path="/shopping-list"
    element={
      <ShoppingList
        shoppingList={shoppingList}
        removeFromShoppingList={removeFromShoppingList}
      />
    }
  />

</Routes>


      {/* Footer */}
      <footer className="text-center py-8 text-gray-500">
        <p>Cook Book - Find recipes with what you have!</p>
      </footer>

    </div>
  );
}

export default App;



