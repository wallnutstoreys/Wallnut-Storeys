import OpenPopupButton from "./OpenPopupButton";

export default function CTA({
    heading = (
        <>
            Let&apos;s create something <span className="italic text-gold font-light">beautiful</span> together.
        </>
    ),
}: {
    heading?: React.ReactNode;
}) {
    return (
        <section className="bg-cream py-32 overflow-hidden relative">
            <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center text-center relative z-10">
                <div className="max-w-4xl">
                    <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Start Your Journey</p>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-teal leading-[1.1] mb-10">{heading}</h2>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <OpenPopupButton>Get Free Consultation</OpenPopupButton>
                    </div>
                </div>

                {/* Decorative monogram (not a heading) */}
                <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.03] select-none pointer-events-none text-[20rem] font-bold text-teal">
                    WNS
                </div>
            </div>
        </section>
    );
}
