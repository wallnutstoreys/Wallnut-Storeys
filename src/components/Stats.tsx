"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
    { label: "Years of Excellence", value: 10, suffix: "+" },
    { label: "Successful Projects", value: 200, suffix: "+" },
    { label: "Square Feet Transformed", value: 200000, suffix: "+" },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = value;
            const totalFrames = duration * 60;
            let frame = 0;

            const timer = setInterval(() => {
                frame++;
                const progress = frame / totalFrames;
                const currentCount = Math.round(end * progress);

                if (frame <= totalFrames) {
                    setCount(currentCount);
                } else {
                    setCount(end);
                    clearInterval(timer);
                }
            }, 1000 / 60);

            return () => clearInterval(timer);
        }
    }, [isInView, value, duration]);

    return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function Stats() {
    return (
        <section className="bg-cream py-16 md:py-24 mt-12 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative"
                        >
                            <div className="text-4xl lg:text-6xl font-sans font-bold text-dark mb-2">
                                <Counter value={stat.value} />
                                <span className="text-2xl lg:text-3xl align-top ml-1 font-sans font-light text-teal">
                                    {stat.suffix}
                                </span>
                            </div>
                            <p className="text-dark/60 uppercase tracking-widest text-xs font-semibold">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
