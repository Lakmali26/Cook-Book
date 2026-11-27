
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Recipe from "../models/Recipe.js";

dotenv.config();

// Sample recipes from our React frontend
const recipes = [
    {
        name: "Tomato Soup",
        ingredients: ["Tomato", "Onion"],
        cookingTime: 15
    },
    {
        name: "Chicken Omelette",
        ingredients: ["Chicken", "Eggs", "Cheese"],
        cookingTime: 20
    },
    {
        name: "Cheese Tomato Sandwich",
        ingredients: ["Cheese", "Tomato"],
        cookingTime: 10
    },
    {
        name: "Potato Salad",
        ingredients: ["Potato", "Lettuce", "Onion"],
        cookingTime: 25
    },
    {
        name: "Chicken Pasta",
        ingredients: ["Chicken", "Pasta", "Cheese"],
        cookingTime: 30
    },
    {
        name: "Vegetable Omelette",
        ingredients: ["Eggs", "Tomato", "Onion"],
        cookingTime: 15
    },
    {
        name: "Chicken Potato Curry",
        ingredients: ["Chicken", "Potato", "Onion"],
        cookingTime: 35
    },
    {
        name: "Pasta Salad",
        ingredients: ["Pasta", "Lettuce", "Tomato", "Cheese"],
        cookingTime: 20
    }
];
// Insert recipes into MongoDB
const seedRecipes = async () => {
    try {
        await connectDB();

        
        await Recipe.insertMany(recipes);

        console.log("Recipes added to MongoDB successfully!");

        process.exit();
    } catch (error) {
        console.error("Error adding recipes:", error.message);
        process.exit(1);
    }
};

seedRecipes();
