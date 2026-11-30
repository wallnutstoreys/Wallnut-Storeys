"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize } from "lucide-react";
import FsLightbox from "fslightbox-react";

export default function ProjectGallery({ images, title }: { images: string[]; title: string }) {
    const [lightbox, setLightbox] = useState({ toggler: false, slide: 1 });
    const open = (n: number) => setLightbox((l) => ({ toggler: !l.toggler, slide: n }));
    const aspects = ["aspect-[1/1]", "aspect-[9/16]", "aspect-[4/5]"];

    return (
        <section className="pb-32 bg-dark">
            <div className="container mx-auto px-6 lg:px-12">
                <h2 className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-12">Project Gallery</h2>
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {images.map((img, idx) => (
                        <button
                            type="button"
                            key={img}
                            onClick={() => open(idx + 1)}
                            aria-label={`Open image ${idx + 1} of ${images.length}`}
                            className={`relative block w-full rounded-2xl overflow-hidden cursor-zoom-in group break-inside-avoid shadow-lg ${aspects[idx % aspects.length]}`}
                        >
                            <Image
                                src={img}
                                alt={`${title}, view ${idx + 1}`}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                    <Maximize className="text-white" size={20} aria-hidden="true" />
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <FsLightbox toggler={lightbox.toggler} sources={images} slide={lightbox.slide} />
        </section>
    );
}
