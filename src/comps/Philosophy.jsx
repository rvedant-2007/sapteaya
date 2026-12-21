export function Philosophy() {
    return (
        <section className="h-screen w-full flex flex-col xl:flex-row items-center gap-20 z-10 justify-center relative bg-gold text-shadow-tea-dust">
            <span className="flex flex-col items-center gap-6">
                <span className="font-hero flex flex-col gap-2 items-center text-center text-7xl">
                    <span className="flex gap-4">
                        <h1>Rs.</h1>
                        <h1 className="text-brick">10</h1>
                    </span>
                    <h1>SINCE FOREVER.</h1>
                </span>
                <span className="font-body text-3xl">
                    <h1>GOOD THINGS DON'T HAVE TO BE EXPENSIVE.</h1>
                </span>
            </span>

            <div className="max-h-[50vh] xl:max-h-[70vh] w-auto object-cover object-center">
                <img src="/img/10rs.png" alt="10 rupees image" />
            </div>
        </section>
    );
}
