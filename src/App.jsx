import { Hero } from "./comps/Hero";
import { Making } from "./comps/Making";
import { Philosophy } from "./comps/Philosophy";

function App() {
    return (
        <main className="min-h-screen w-full overflow-hidden relative">
            <Hero />
            <Making />
            <Philosophy />
        </main>
    );
}

export default App;
