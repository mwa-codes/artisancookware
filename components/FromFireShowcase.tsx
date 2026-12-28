import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FromFireShowcase() {
    return (
        <section className="bg-[#080a11] py-20 sm:py-24">
            <div className="container-site">
                <div className="flex flex-wrap items-end justify-between gap-8">
                    <div className="max-w-2xl">
                        <div className="eyebrow">
                            <span className="eyebrow-line" />
                            <span className="eyebrow-text text-gold">Interactive Artwork</span>
                        </div>
                        <h2 className="font-heading text-section font-light text-white">From Fire to Form</h2>
                        <p className="mt-6 text-[15px] font-light leading-relaxed text-[rgba(255,255,255,0.55)]">
                            Aluminium ingots melt into glowing particles and take the shape of a lidded pot. Drag to turn, tap the floor for
                            ripples, or choose a stage — an artistic picture, not a record of the factory process.
                        </p>
                    </div>
                    <Link
                        href="/from-fire"
                        className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.25)] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.08em] text-[rgba(255,255,255,0.7)] transition hover:border-[rgba(255,255,255,0.7)] hover:text-white"
                    >
                        View Full Screen
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="mt-12 overflow-hidden border border-[rgba(255,255,255,0.08)]">
                    <iframe
                        src="/from-fire.html"
                        title="Interactive 3D artwork: aluminium ingots melting into glowing particles and forming a lidded pot"
                        loading="lazy"
                        className="block h-[60svh] min-h-[420px] w-full border-0"
                    />
                </div>
            </div>
        </section>
    );
}
