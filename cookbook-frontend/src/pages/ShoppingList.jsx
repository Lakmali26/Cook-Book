
function ShoppingList({ shoppingList, removeFromShoppingList }) {
  return (
    <section className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 mx-6 my-12">

      <h3 className="text-2xl font-bold text-gray-800 mb-2">
        My Shopping List
      </h3>

      <p className="text-gray-500 mb-6">
        Ingredients you need to buy.
      </p>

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

      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-green-700 font-semibold">
          Total items: {shoppingList.length}
        </p>
      </div>

    </section>
  );
}

export default ShoppingList;
