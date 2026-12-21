import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import { useRef } from "react";

export function Philosophy() {
    const cont = useRef(null);

    useGSAP(() => {
        gsap.from(".slide-up", {
            opacity: 0,
            y: 20,
            duration: 0.7,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".slide-up",
                start: "top 80%",
            },
        });
    }, {scope: cont});

    return (
        <section
            ref={cont}
            className="h-screen w-full flex flex-col xl:flex-row items-center gap-20 z-10 justify-center relative bg-gold text-shadow-tea-dust overflow-hidden"
        >
            <span className="flex flex-col items-center gap-6">
                <span className="font-hero flex flex-col gap-2 items-center text-center text-4xl md:text-7xl">
                    <span className="slide-up flex gap-4">
                        <h1>Rs.</h1>
                        <h1 className="text-brick">10</h1>
                    </span>
                    <h1 className="slide-up">SINCE FOREVER.</h1>
                </span>
                <span className="slide-up text-center font-body text-xl md:text-3xl">
                    <h1>GOOD THINGS DON'T HAVE TO BE EXPENSIVE.</h1>
                </span>
            </span>

            <div className="max-h-[50vh] xl:max-h-[70vh] w-auto object-cover object-center">
                <img src="/img/10rs.png" alt="10 rupees image" />
            </div>
        </section>
    );
}
