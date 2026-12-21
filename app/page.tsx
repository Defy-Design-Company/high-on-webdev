import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#ede9e0] text-[#17150f]">
            <SiteHeader />

            <section className="relative grid min-h-[680px] lg:min-h-[760px] lg:grid-cols-2">
                <div className="group relative flex min-h-[340px] items-end overflow-hidden p-7 sm:p-12 lg:min-h-0">
                    <Image
                        src="/assets/equipment_02.jpg"
                        alt="High On strength training floor"
                        fill
                        priority
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17150f] via-[#17150f]/20 to-transparent" />
                    <div className="relative z-10 max-w-xl text-[#ede9e0]">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#e0c174]">
                            High On Fitness
                        </p>
                        <h1 className="text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
                            Train on OMR.
                        </h1>
                        <p className="mt-5 max-w-md text-base leading-7 text-[#cfc8b6]">
                            Strength, conditioning and classes at Sholinganallur
                            and Karapakkam.
                        </p>
                        <Link
                            href="/#trial"
                            className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#c8a24a] px-7 font-semibold text-[#17150f] transition hover:bg-[#e0c174]"
                        >
                            Book a free trial <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>

                <div className="group relative flex min-h-[340px] items-end overflow-hidden p-7 sm:p-12 lg:min-h-0">
                    <Image
                        src="/assets/steam_bath.jpg"
                        alt="Recovery HO steam and contrast facilities"
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121a1e] via-[#121a1e]/25 to-transparent" />
                    <div className="relative z-10 max-w-xl text-right ml-auto text-[#ede9e0]">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[#b5c6ce]">
                            Recovery HO
                        </p>
                        <h2 className="text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
                            Recover in the same building.
                        </h2>
                        <p className="mt-5 ml-auto max-w-md text-base leading-7 text-[#b5c6ce]">
                            Ice, steam and contrast sessions. No membership
                            needed.
                        </p>
                        <Link
                            href="/recovery"
                            className="mt-7 inline-flex min-h-12 items-center gap-3 bg-[#a8c6d4] px-7 font-semibold text-[#121a1e] transition hover:bg-[#c3cbd0]"
                        >
                            Explore Recovery HO <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-[#17150f] px-5 py-16 text-[#ede9e0] sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
                    {[
                        {
                            name: "Sholinganallur",
                            text: "2nd Floor, SRJ Tower, No 26B, Rajiv Gandhi Salai, OMR, Chennai 600119",
                            href: "/branches",
                        },
                        {
                            name: "Karapakkam",
                            text: "Visit the branch page for location and session details.",
                            href: "/branches",
                        },
                        {
                            name: "Recovery HO",
                            text: "Ice, heat and contrast sessions. No membership needed.",
                            href: "/recovery",
                        },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="border-t-2 border-[#c8a24a] pt-5 transition hover:border-[#e0c174]"
                        >
                            <h2 className="text-2xl font-semibold">{item.name}</h2>
                            <p className="mt-3 max-w-md text-sm leading-6 text-[#b8b2a4]">
                                {item.text}
                            </p>
                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e0c174]">
                                Explore <ArrowRight size={15} />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="px-5 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 flex items-end justify-between gap-6">
                        <h2 className="max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
                            They said it better than we can.
                        </h2>
                        <Link
                            href="/testimonials"
                            className="hidden border-b-2 border-[#c8a24a] pb-1 text-sm font-semibold sm:block"
                        >
                            All [N] testimonials
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                        {[
                            ["MEMBER 1 NAME", "Sholinganallur · [−14 kg in 7 months]"],
                            ["MEMBER 2 NAME", "[BRANCH] · [WHAT CHANGED]"],
                            ["MEMBER 3 NAME", "[BRANCH] · [WHAT CHANGED]"],
                            ["MEMBER 4 NAME", "Karapakkam · [WHAT CHANGED]"],
                            ["MEMBER 5 NAME", "[BRANCH] · [WHAT CHANGED]"],
                            ["MEMBER 6 NAME", "Recovery HO · [WHAT CHANGED]"],
                        ].map(([name, detail], index) => (
                            <article key={name} className="flex min-w-0 flex-col gap-3">
                                <div className="relative aspect-[9/16] overflow-hidden bg-[#ded7c8]">
                                    <span className="absolute bottom-3 left-3 text-[10px] text-[#4e5553]">
                                        Poster {index + 1}: 9:16
                                    </span>
                                    <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#17150f] text-[#e0c174] shadow-lg">
                                        <span
                                            aria-hidden="true"
                                            className="ml-1 block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-[#e0c174]"
                                        />
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">{name}</p>
                                    <p className="mt-1 text-[11px] leading-4 text-[#4e5553]">
                                        {detail}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 flex items-end justify-between gap-6">
                        <h2 className="max-w-xl text-4xl font-semibold leading-tight">
                            Train your way.
                        </h2>
                        <Link
                            href="/testimonials"
                            className="hidden border-b-2 border-[#c8a24a] pb-1 text-sm font-semibold sm:block"
                        >
                            View all
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {[
                            ["Strength", "/assets/musclebuilding.jpg"],
                            ["Personal training", "/assets/personaltraining.jpg"],
                            ["CrossFit / HIIT", "/assets/crossfit.jpg"],
                            ["Boxing", "/assets/boxing.jpg"],
                            ["Cardio", "/assets/cardio.jpg"],
                            ["Zumba", "/assets/zumba.jpg"],
                            ["Equipment", "/assets/equipment_1.jpg"],
                            ["Consultation", "/assets/consultation.jpg"],
                        ].map(([label]) => (
                            <article key={label} className="relative aspect-[4/5] overflow-hidden bg-[#ded7c8]">
                                <h3 className="absolute bottom-4 left-4 text-sm font-semibold text-[#17150f] sm:text-base">
                                    {label}
                                </h3>
                                <p className="absolute bottom-12 left-4 text-[11px] text-[#4e5553]">
                                    Photo 4:5 · {label}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="trial" className="bg-[#c8a24a] px-5 py-12 text-[#17150f] sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                            Start with one free session
                        </p>
                        <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                            Meet the team before you decide.
                        </h2>
                    </div>
                    <a
                        href="https://wa.me/919445577662?text=Hi%20High%20On!%20I'd%20like%20to%20book%20a%20free%20trial."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center bg-[#17150f] px-7 font-semibold text-[#ede9e0]"
                    >
                        Book on WhatsApp
                    </a>
                </div>
            </section>

            <SiteFooter />
        </main>
    );
}
