import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import { useRef } from "react";

export function Footer() {
    function toLink() {
        window.open("https://example.com", "_blank");
    }

    const cont = useRef(null);

    useGSAP(() => {
        gsap.from(".slide-up", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
                trigger: cont.current,
                start: "top 30%",
            }
        });
    }, {scope: cont});

    return (
        <footer ref={cont} className="h-screen w-full relative overflow-hidden bg-[url('/img/tea_shop_outside.png')] bg-cover bg-center text-tea-dust flex items-end justify-center">
            <div className="absolute inset-0 bg-linear-to-t from-gold from-0% to-transparent to-60%"></div>
            <span className="z-10 pb-8 flex flex-col gap-6 items-center">
                <h1 className="slide-up font-sub text-2xl md:text-4xl font-bold text-center">
                    சாப்TEAயா? இல்லனா வந்து சாப்பிடு.
                </h1>
                <button
                    className="slide-up rounded-full bg-chai px-4 py-2 font-semibold cursor-pointer border-2 border-transparent hover:bg-transparent hover:border-tea-dust transition-all duration-300"
                    onClick={() => toLink()}
                >
                    Find our கடை ↗
                </button>
                <p className="slide-up font-sub text-lg text-center">
                    Open from 5 AM. Until the last story ends.
                </p>
            </span>
        </footer>
    );
}
