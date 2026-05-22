export default function RecipeCard({ recipe }) {

    return (
        <div className="bg-white rounded shadow overflow-hidden">

            <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-48 object-cover"
            />

            <div className="p-4">

                <h2 className="text-xl font-bold">
                    {recipe.title}
                </h2>

                <p className="text-gray-500">
                    {recipe.category}
                </p>

            </div>
        </div>
    );
}