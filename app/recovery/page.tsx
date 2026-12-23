import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
    title: "Recovery HO",
    description: "Explore Recovery HO ice, steam and contrast recovery sessions.",
};

export default function RecoveryPage() {
    return (
        <main className="bg-[#e6ebec] text-[#121a1e]">
            <SiteHeader dark />
            <section className="mx-auto grid max-w-7xl items-stretch gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
                <div className="flex flex-col justify-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#6b757b]">Recovery HO</p>
                    <h1 className="mt-4 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">
                        Cold, heat, and time back.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-[#44525a]">
                        Book ice, steam and contrast sessions at Recovery HO.
                        No gym membership is required.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="https://wa.me/919445577662?text=Hi%20Recovery%20HO!%20I'd%20like%20to%20book%20a%20session."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-12 items-center gap-2 bg-[#a8c6d4] px-7 font-semibold"
                        >
                            Book a session <ArrowRight size={18} />
                        </a>
                        <Link href="#sessions" className="inline-flex min-h-12 items-center border border-[#121a1e] px-7 font-semibold">
                            See sessions
                        </Link>
                    </div>
                </div>
                <div className="grid h-[420px] w-full grid-cols-[minmax(0,2fr)_minmax(88px,1fr)] gap-3 sm:h-[520px]">
                    <div className="relative h-full bg-[#d4dcde]">
                        <span className="absolute bottom-4 left-4 text-xs text-[#44525a]">
                            Your actual plunge tub · Photo 3:4
                        </span>
                    </div>
                    <div className="grid h-full grid-rows-2 gap-3">
                        <div className="relative bg-[#d4dcde]">
                            <span className="absolute bottom-3 left-3 text-xs text-[#44525a]">
                                Steam room · 1:1
                            </span>
                        </div>
                        <div className="flex flex-col justify-end bg-[#121a1e] p-4 text-[#e6ebec]">
                            <p className="text-3xl font-semibold">11°C</p>
                            <p className="mt-1 text-xs text-[#9fafb6]">
                                held, every session
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="sessions" className="bg-[#121a1e] px-5 py-14 text-[#e6ebec] sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-4xl font-semibold">Choose a recovery session.</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {[
                            ["Ice bath", "Targeted cold recovery after lifting or a high-output session."],
                            ["Steam", "A focused heat session to loosen up and reset."],
                            ["Contrast round", "Alternating hot and cold recovery in one guided visit."],
                        ].map(([name, text]) => (
                            <article key={name} className="border-t-2 border-[#a8c6d4] pt-5">
                                <h3 className="text-xl font-semibold">{name}</h3>
                                <p className="mt-3 text-sm leading-6 text-[#9fafb6]">{text}</p>
                            </article>
                        ))}
                    </div>
                    <a
                        href="https://wa.me/919445577662?text=Hi%20Recovery%20HO!%20I'd%20like%20to%20check%20available%20session%20times."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-12 items-center bg-[#a8c6d4] px-7 font-semibold text-[#121a1e]"
                    >
                        Check available times
                    </a>
                </div>
            </section>
            <SiteFooter dark />
        </main>
    );
}
