import React, { Component } from "react";

/**
 * Étape 1 : Interface du state
 */
interface CounterState {
    count: number;
}

/**
 * Étape 2 : Composant classe sans props
 */
class Counter extends Component<{}, CounterState> {
    /**
     * Étape 3 : Initialisation du state
     */
    state: CounterState = {
        count: 0,
    };

    /**
     * Étape 4 : Méthode d’incrémentation
     */
    increment = (): void => {
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div className="mt-8 rounded-xl bg-white p-6 text-center shadow-lg">
                <p className="mb-4 text-xl font-semibold text-gray-700">
                    Count : <span className="text-indigo-600">{this.state.count}</span>
                </p>

                <button
                    onClick={this.increment}
                    className="rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white transition hover:bg-indigo-700 active:scale-95"
                >
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;
