export function Emotion() {
    return (
        <section className="sec-03 absolute inset-0 h-screen w-full bg-transparent flex flex-col xl:flex-row gap-12 items-center justify-center text-tea-dust z-30 overflow-hidden">
            <div>
                <img
                    src="/img/tea_hero (1).png"
                    alt="TEA IMAGE"
                    className="max-h-[50vh] xl:max-h-[70vh] w-auto object-cover object-center"
                />
            </div>
            <span className="font-hero text-3xl md:text-7xl flex flex-col items-center justify-center text-center">
                <span className="sec-03-text flex gap-8">
                    <h1>ஆயிரம்</h1>
                    <h1 className="text-brick">கதைகள்.</h1>
                </span>
                <span className="sec-03-text flex gap-8">
                    <h1>ஒரு</h1>
                    <h1 className="text-brick">டீ.</h1>
                </span>
            </span>
        </section>
    );
}
