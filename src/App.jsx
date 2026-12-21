import { useState, useEffect } from "react";

import { Hero } from "./comps/Hero";
import { Making } from "./comps/Making";
import { Philosophy } from "./comps/Philosophy";
import { Footer } from "./comps/Footer";
import Preloader from "./comps/Preloader";

function App() {
    const [loading, setLoading] = useState(true);

    // Prevent background scrolling while the preloader is visible
    useEffect(() => {
        document.body.style.overflow = loading ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [loading]);

    return (
        <>
            {loading && <Preloader onComplete={() => setLoading(false)} />}
            <main className="min-h-screen w-full overflow-hidden relative">
                <Hero />
                <Making />
                <Philosophy />
                <Footer />
            </main>
        </>
    );
}

export default App;
