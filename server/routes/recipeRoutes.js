const router = require('express').Router();

const multer = require('multer');

const storage = require('../utils/cloudinary');

const upload = multer({ storage });

const auth = require('../middleware/authMiddleware');

const {
    createRecipe,
    getRecipes,
    searchRecipes
} = require('../controllers/recipeController');

router.post(
    '/',
    auth,
    upload.single('image'),
    createRecipe
);

router.get('/', getRecipes);

router.get('/search', searchRecipes);

module.exports = router;