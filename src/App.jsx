import { Hero } from "./comps/Hero";
import { Making } from "./comps/Making";
import { Philosophy } from "./comps/Philosophy";
import { Footer } from "./comps/Footer";

function App() {
    return (
        <main className="min-h-screen w-full overflow-hidden relative">
            <Hero />
            <Making />
            <Philosophy />
            <Footer />
        </main>
    );
}

export default App;
