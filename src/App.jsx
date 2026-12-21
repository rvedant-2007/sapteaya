import { Hero } from "./comps/Hero";
import { Making } from "./comps/Making";
import { Emotion } from "./comps/Emotion";

function App() {
    return (
        <main className="min-h-screen w-full overflow-hidden relative">
            <Hero />
            <Making />
        </main>
    );
}

export default App;
