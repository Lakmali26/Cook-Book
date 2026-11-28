
import omeletteImage from "../assets/images/omelette.jpg";
import pastaImage from "../assets/images/pasta.jpg";
import chickenSaladImage from "../assets/images/chicken-salad.jpg";
import potatoSaladImage from "../assets/images/potato-salad.jpg";
function Recipes({
  availableIngredients,
  ingredients,
  selectIngredient,
  maxCookingTime,
  setMaxCookingTime,
  findRecipes,
  loading,
  error,
  hasSearched,
  matchingRecipes,
  addToShoppingList
}) {
  return (
    <>
      {/* Ingredient selection */}
      <section className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 mx-6 my-12">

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
                   <img
                   src={
                   recipe.name.toLowerCase().includes("omelette")
                   ? omeletteImage
                   : recipe.name.toLowerCase().includes("pasta")
                   ? pastaImage
                   : recipe.name.toLowerCase().includes("chicken salad")
                   ? chickenSaladImage
                   : recipe.name.toLowerCase().includes("potato salad")
                   ? potatoSaladImage
                   : omeletteImage
                   }
                   alt={recipe.name}
                   className="w-full h-48 object-cover rounded-xl mb-4"
                   />
                     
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
                            <li key={index}>{instruction}</li>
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
    </>
  );
}

export default Recipes;
