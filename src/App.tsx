import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

function App() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md space-y-6">
                <Greeting name="Yacine" />
                <Counter />
            </div>
        </div>
    );
}

export default App;
