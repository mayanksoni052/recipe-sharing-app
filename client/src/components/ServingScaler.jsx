import { useState } from 'react';

export default function ServingScaler({
    ingredients,
    servings
}) {

    const [count, setCount] = useState(servings);

    const scale = count / servings;

    return (
        <div>

            <input
                type="number"
                value={count}
                onChange={(e) =>
                    setCount(Number(e.target.value))
                }
                className="border p-2 mb-4"
            />

            {ingredients.map((ingredient, index) => (
                <p key={index}>
                    {ingredient} x {scale.toFixed(1)}
                </p>
            ))}
        </div>
    );
}