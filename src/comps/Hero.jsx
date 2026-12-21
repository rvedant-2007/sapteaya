import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
    const cont = useRef(null);

    useGSAP(
        () => {
            gsap.to(".tea-image", {
                y: -12,
                rotationZ: 1,
                duration: 3.2,
                yoyo: true,
                repeat: -1,
                ease: "power2.inOut",
            });

            gsap.to(".glass-animate", {
                y: 6,
                delay: 0.2,
                rotationZ: -0.5,
                duration: 2.8,
                yoyo: true,
                repeat: -1,
                ease: "power2.inOut",
            });

            gsap.to(".pot-animate", {
                x: 2,
                delay: 0.1,
                rotationZ: -0.2,
                transformOrigin: "center center",
                duration: 2.2,
                yoyo: true,
                repeat: -1,
                ease: "power2.inOut",
            });

            gsap.to(".cup-animate", {
                y: 4,
                delay: 0.3,
                duration: 2,
                yoyo: true,
                repeat: -1,
                ease: "power2.inOut",
            });

            gsap.from(".hero-text", {
                delay: 0.3,
                y: 3,
                opacity: 0,
                stagger: 0.2,
                scale: 0.99,
                transformOrigin: "bottom center",
                duration: 0.6,
                ease: "power2.inOut",
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="h-screen pb-12 xl:pb-0 w-full relative overflow-hidden bg-tea-dust text-milk flex flex-col items-center justify-center"
        >
            <div className="relative h-full w-full flex flex-col gap-2 mt-68 xl:mt-12 items-center justify-center">
                <span className="hero-text font-hero text-5xl md:text-7xl xl:text-9xl flex items-center justify-center text-center">
                    <h1>சாப்</h1>
                    <h1 className="font-bold text-chai">TEA</h1>
                    <h1>யா?</h1>
                </span>
                <span className="hero-text font-body text-3xl flex flex-col gap-2 items-center">
                    <h1>NOT JUST A</h1>
                    <h1>
                        <span className="italic">₹10 </span>
                        TEA
                    </h1>
                </span>
            </div>

            <div className="tea-image pb-2">
                <img
                    src="/img/tea_01 (1).png"
                    alt="Hero Tea Image"
                    className="object-cover object-center max-h-[50vh] w-auto"
                />
            </div>

            <div className= "flex flex-col gap-2 items-center text-center my-2">
                <p className="font-sub">
                    A fictional tea shop. A real design experiment.
                </p>
                <p className="font-sub">SCROLL பண்ணுங்க.</p>
            </div>

            {/* TEA CUP */}

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="cup-animate lucide lucide-coffee preview-icon absolute left-4 md:left-14 bottom-[30vh] size-18 rotate-8"
            >
                <path d="M10 2v2" />
                <path d="M14 2v2" />
                <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
                <path d="M6 2v2" />
            </svg>

            {/* TEA GLASS */}

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="glass-animate lucide lucide-glass-water preview-icon absolute right-12 top-[20vh] xl:top-[30vh] size-18 -rotate-6"
            >
                <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" />
                <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />
            </svg>

            {/* POT */}

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="pot-animate lucide lucide-cooking-pot preview-icon absolute right-4 md:right-8 bottom-[20vh] size-18 rotate-2"
            >
                <path d="M2 12h20" />
                <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
                <path d="m4 8 16-4" />
                <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
            </svg>
        </section>
    );
}
