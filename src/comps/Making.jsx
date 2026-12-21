import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, useGSAP);

import { useRef } from "react";

import { Emotion } from "./Emotion";

export function Making() {
    const cont = useRef(null);

    useGSAP(
        () => {
            const t1 = gsap.timeline({
                scrollTrigger: {
                    trigger: cont.current,
                    start: "top top",
                    end: "+=200%",
                    scrub: 0.8,
                    pin: true,
                },
            });
            // ANIMATE INITIAL TEXTS
            gsap.from(".text-sec-01", {
                opacity: 0,
                y: 20,
                duration: 0.7,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: ".text-sec-01",
                    start: "top 80%",
                },
            });
            // FADE OUT SEC-01
            t1.to(".sec-01", {
                opacity: 0,
                y: -20,
            });
            // BRING IN SEC-02
            t1.from(
                ".sec-02",
                {
                    opacity: 0,
                    y: 20,
                    rotationZ: -2,
                    ease: "power2.inOut",
                },
                "-=0.3",
            );
            // BRING IN CARDS
            gsap.utils.toArray(".card-sec-02").forEach((el) => {
                t1.from(el, {
                    opacity: 0,
                    scale: 1.1,
                    ease: "power2.inOut",
                });
            });
            // FADE OUT CARDS
            gsap.utils.toArray(".card-sec-02").forEach((el) => {
                t1.to(el, {
                    opacity: 0,
                    scale: 0.9,
                    ease: "power2.inOut",
                });
            });
            // SCALE SEC-02
            t1.to(".sec-02", {
                height: "100vh",
                width: "100vw",
                ease: "power2.inOut",
            });
            // BRINGING IN SEC-03
            t1.from(".sec-03", {
                opacity: 0,
                duration: 0.6,
            });
            // BRINGING IN SEC-03-TEXT
            t1.from(".sec-03-text", {
                opacity: 0,
                y: 20,
                duration: 0.7,
                stagger: 0.1,
            }, "<");
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="h-screen w-full relative overflow-hidden bg-chai text-milk flex items-center justify-center"
        >
            <div className="sec-01 absolute h-full w-full flex flex-col gap-8 items-center justify-center z-10">
                <span className="h-fit w-full flex flex-col items-center justify-center text-5xl md:text-7xl">
                    <span className="text-sec-01 font-hero flex items-center gap-4 text-center">
                        <h1>NO</h1>
                        <h1 className="text-tea-dust">SECRETS.</h1>
                    </span>
                    <span className="text-sec-01 font-hero flex items-center gap-4 text-center">
                        <h1>JUST</h1>
                        <h1 className="text-tea-dust">TEA.</h1>
                    </span>
                </span>
                <p className="text-sec-01 font-sub text-wrap text-lg md:text-2xl text-center">
                    Good milk. Strong tea. A master's touch.
                </p>
            </div>
            <div className="sec-02 absolute h-[90vh] w-[90vw] bg-gold font-body flex flex-col gap-4 md:gap-8 p-0 md:p-[12vh] items-center justify-center z-10">
                <div className="card-sec-02 font-body text-brick text-bold font-bold">
                    <p>The Art of a Tea.</p>
                </div>
                <div className="flex flex-col xl:flex-row gap-16 md:gap-24 items-center justify-center">
                    <div className="card-sec-02 h-40 w-40 md:h-48 md:w-48 p-4 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                            className="lucide lucide-leaf preview-icon size-8"
                        >
                            <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
                            <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />
                        </svg>
                        <span className="flex flex-col gap-2 items-center justify-center text-center">
                            <p>01 / The Origin.</p>
                            <p>Every great sip begins with a humble leaf.</p>
                        </span>
                    </div>
                    <div className="card-sec-02 h-40 w-40 md:h-48 md:w-48 p-4 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                            className="lucide lucide-flame preview-icon size-8"
                        >
                            <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                        </svg>
                        <span className="flex flex-col gap-2 items-center justify-center text-center">
                            <p>02 / The Alchemy.</p>
                            <p>Milk, leaves and a little patience.</p>
                        </span>
                    </div>
                    <div className="card-sec-02 h-40 w-40 md:h-48 md:w-48 p-4 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                            className="lucide lucide-droplet preview-icon size-8"
                        >
                            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />
                        </svg>
                        <span className="flex flex-col gap-2 items-center justify-center text-center">
                            <p>03 / The Ritual.</p>
                            <p>A master's touch. A perfect finish.</p>
                        </span>
                    </div>
                </div>
            </div>
            <Emotion />
        </section>
    );
}
