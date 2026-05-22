const Recipe = require('../models/Recipe');

exports.createRecipe = async (req, res) => {

    try {

        const recipe = await Recipe.create({
            ...req.body,
            image: req.file.path,
            createdBy: req.user.id
        });

        res.json(recipe);

    } catch (error) {

        res.status(500).json(error);
    }
}

exports.getRecipes = async (req, res) => {

    try {

        const recipes = await Recipe.find();

        res.json(recipes);

    } catch (error) {

        res.status(500).json(error);
    }
}

exports.searchRecipes = async (req, res) => {

    try {

        const ingredient = req.query.ingredient;

        const recipes = await Recipe.find({
            ingredients: {
                $regex: ingredient,
                $options: 'i'
            }
        });

        res.json(recipes);

    } catch (error) {

        res.status(500).json(error);
    }
}