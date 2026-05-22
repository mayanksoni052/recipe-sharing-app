import { useEffect, useState } from 'react';

import api from '../services/api';

import RecipeCard from '../components/RecipeCard';

export default function Home() {

    const [recipes, setRecipes] = useState([]);

    const [search, setSearch] = useState('');

    const fetchRecipes = async () => {

        const res = await api.get('/recipes');

        setRecipes(res.data);
    }

    useEffect(() => {
        fetchRecipes();
    }, []);

    const handleSearch = async () => {

        const res = await api.get(
            `/recipes/search?ingredient=${search}`
        );

        setRecipes(res.data);
    }

    return (
        <div className="p-6">

            <div className="flex gap-2 mb-6">

                <input
                    type="text"
                    placeholder="Search ingredient..."
                    className="border p-2"
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <button
                    onClick={handleSearch}
                    className="bg-green-500 text-white px-4 rounded"
                >
                    Search
                </button>

            </div>

            <div className="grid md:grid-cols-3 gap-6">

                {recipes.map(recipe => (
                    <RecipeCard
                        key={recipe._id}
                        recipe={recipe}
                    />
                ))}

            </div>

        </div>
    );
}