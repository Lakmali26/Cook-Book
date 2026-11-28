
import homeFood from "../assets/images/home-food.jpg";

function Home() {
  return (
    <section className="text-center py-16 px-6">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        What Can You Cook Today?
      </h2>

      <p className="text-gray-600 text-lg">
        Find delicious recipes using the ingredients you already have at home.
      </p>

      {/* Home page food image */}
      <img
        src={homeFood}
        alt="Delicious food"
        className="w-full max-w-6xl h-96 object-cover rounded-2xl shadow-lg mx-auto mt-10"
      />
    </section>
  );
}

export default Home;

