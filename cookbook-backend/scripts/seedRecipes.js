
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Recipe from "../models/Recipe.js";

dotenv.config();

// Existing recipes with cooking instructions
const recipes = [
    {
        name: "Tomato Cheese Omelette",
        instructions: [
            "Beat the eggs in a bowl.",
            "Chop the tomato and grate the cheese.",
            "Heat a little oil in a pan.",
            "Add the eggs and tomato.",
            "Add the cheese and cook until the eggs are ready."
        ]
    },
    {
        name: "Tomato Cheese Pasta",
        instructions: [
            "Boil the pasta in water until it is soft.",
            "Chop the tomato and onion.",
            "Heat a little oil in a pan.",
            "Add the tomato and onion and cook for a few minutes.",
            "Add the cooked pasta and cheese.",
            "Mix everything together and serve."
        ]
    },
    {
        name: "Chicken Salad",
        instructions: [
            "Cook the chicken thoroughly in a pan.",
            "Wash and chop the lettuce and tomato.",
            "Chop the onion.",
            "Cut the cooked chicken into small pieces.",
            "Mix all ingredients in a bowl and serve."
        ]
    },
    {
        name: "Potato Omelette",
        instructions: [
            "Peel and cut the potatoes into small pieces.",
            "Boil the potatoes until they are soft.",
            "Beat the eggs in a bowl.",
            "Chop the onion.",
            "Mix the potatoes and onion with the eggs.",
            "Cook the mixture in a pan until the eggs are ready."
        ]
    },
    {
        name: "Tomato Soup",
        instructions: [
            "Wash and chop the tomatoes.",
            "Chop the onion.",
            "Heat a little oil in a pot.",
            "Add the onion and cook until soft.",
            "Add the tomatoes and water.",
            "Simmer until the tomatoes are soft.",
            "Blend the soup until smooth and serve."
        ]
    },
    {
        name: "Chicken Omelette",
        instructions: [
            "Cook the chicken thoroughly and cut it into small pieces.",
            "Beat the eggs in a bowl.",
            "Add the chicken and grated cheese.",
            "Heat a little oil in a pan.",
            "Pour the mixture into the pan.",
            "Cook until the eggs are fully set."
        ]
    },
    {
        name: "Cheese Tomato Sandwich",
        ingredients: ["Bread", "Cheese", "Tomato"],
        instructions: [
            "Wash and slice the tomato.",
            "Place cheese and tomato slices on a piece of bread.",
            "Cover with another slice of bread.",
            "Toast the sandwich until golden and the cheese melts.",
            "Cut in half and serve."
        ]
    },
    {
        name: "Potato Salad",
        instructions: [
            "Wash and peel the potatoes.",
            "Boil the potatoes until they are soft.",
            "Allow the potatoes to cool and cut them into pieces.",
            "Wash and chop the lettuce.",
            "Chop the onion.",
            "Mix everything in a bowl and serve."
        ]
    },
    {
        name: "Chicken Pasta",
        instructions: [
            "Boil the pasta until it is soft.",
            "Cut the chicken into small pieces.",
            "Cook the chicken thoroughly in a pan.",
            "Add the cooked pasta.",
            "Add the cheese and mix well.",
            "Cook until the cheese melts and serve."
        ]
    },
    {
        name: "Vegetable Omelette",
        instructions: [
            "Beat the eggs in a bowl.",
            "Wash and chop the tomato and onion.",
            "Add the vegetables to the eggs.",
            "Heat a little oil in a pan.",
            "Pour the egg mixture into the pan.",
            "Cook until the eggs are fully set."
        ]
    },
    {
        name: "Chicken Potato Curry",
        instructions: [
            "Peel and cut the potatoes into pieces.",
            "Cut the chicken into small pieces.",
            "Chop the onion.",
            "Cook the chicken and onion in a pot.",
            "Add the potatoes and curry spices.",
            "Add water and simmer until the chicken and potatoes are fully cooked."
        ]
    },
    {
        name: "Pasta Salad",
        instructions: [
            "Boil the pasta until it is soft.",
            "Drain the pasta and allow it to cool.",
            "Wash and chop the lettuce and tomato.",
            "Cut the cheese into small pieces.",
            "Mix all ingredients in a bowl.",
            "Serve the pasta salad."
        ]
    }
];

// Update existing recipes in MongoDB
const updateRecipes = async () => {
    try {
        await connectDB();

        let updatedCount = 0;

       for (const recipe of recipes) {
    const result = await Recipe.updateOne(
        { name: recipe.name },
        {
            $set: {
                instructions: recipe.instructions,
                ...(recipe.ingredients && { ingredients: recipe.ingredients })
            }
        }
    );

    if (result.matchedCount > 0) {
        updatedCount++;
    } else {
        console.log("Recipe not found:", recipe.name);
    }
}
         
            console.log(
            `Cooking instructions added to ${updatedCount} recipes.`
        );

        process.exit();

    } catch (error) {
        console.error("Error updating recipes:", error.message);
        process.exit(1);
    }
};

updateRecipes();

