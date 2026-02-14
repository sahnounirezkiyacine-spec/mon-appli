import React from "react";

/**
 * Étape 1 : Définition des props
 */
interface GreetingProps {
    name: string;
}

/**
 * Étape 2 : Composant fonctionnel typé
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
    return (
        <div className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-center shadow-lg">
            <h1 className="text-2xl font-bold text-white">
                Hello, {name} 👋
            </h1>
            <p className="mt-2 text-indigo-100">
                Bienvenue sur mon application React + TypeScript
            </p>
        </div>
    );
};

export default Greeting;
