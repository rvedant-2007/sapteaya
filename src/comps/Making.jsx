import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, useGSAP);

import { useRef } from "react";

export function Making() {
    const cont = useRef(null);

    useGSAP(
        () => {
            const t1 = gsap.timeline({
                scrollTrigger: {
                    trigger: cont.current,
                    start: "top top",
                    end: "+=100%",
                    scrub: 0.8,
                    pin: true,
                },
            });

            t1.to(".sec-01", {
                opacity: 0,
                y: -20,
            });
            t1.from(
                ".sec-02",
                {
                    opacity: 0,
                    y: 20,
                    rotationZ: -2,
                },
                "-=0.3",
            );
            gsap.utils.toArray(".card-sec-02").forEach((el) => {
                t1.from(el, {
                    opacity: 0,
                    scale: 1.1,
                });
            });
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
                    <span className="font-hero flex items-center gap-4 text-center">
                        <h1>NO</h1>
                        <h1 className="text-tea-dust">SECRETS.</h1>
                    </span>
                    <span className="font-hero flex items-center gap-4 text-center">
                        <h1>JUST</h1>
                        <h1 className="text-tea-dust">TEA.</h1>
                    </span>
                </span>
                <p className="font-sub text-wrap text-lg md:text-2xl text-center">
                    Good milk. Strong tea. A master's touch.
                </p>
            </div>
            <div className="sec-02 absolute h-[90vh] w-[90vw] bg-gold font-body flex flex-col xl:flex-row gap-28 items-center justify-center z-10">
                <div className="card-sec-02 h-45 w-45 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                    <p>01 / The leaves.</p>
                </div>
                <div className="card-sec-02 h-45 w-45 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                    02 / The boil.
                </div>
                <div className="card-sec-02 h-45 w-45 bg-brick text-milk flex flex-col gap-6 items-center justify-center rounded-lg">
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
                    03 / The pour.
                </div>
            </div>
        </section>
    );
}
