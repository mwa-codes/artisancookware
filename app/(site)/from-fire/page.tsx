import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "From Fire to Form — Interactive 3D Artwork",
    description:
        "Interactive 3D artwork from Artisan Cookware: watch aluminium ingots melt into glowing particles and take the shape of a lidded pot. Drag to turn, tap the floor for ripples, or choose a stage.",
    alternates: {
        canonical: "https://www.artisancookware.co/from-fire",
    },
    openGraph: {
        title: "From Fire to Form — Interactive 3D Artwork | Artisan Cookware",
        description:
            "Watch aluminium ingots melt into glowing particles and form a lidded pot — an interactive 3D piece from Artisan Cookware.",
    },
};

export default function FromFirePage() {
    return (
        <div className="bg-white pt-[68px]">
            <iframe
                src="/from-fire.html"
                title="Interactive 3D artwork: aluminium ingots melting into glowing particles and forming a lidded pot"
                className="block h-[80svh] w-full border-0"
            />
        </div>
    );
}
