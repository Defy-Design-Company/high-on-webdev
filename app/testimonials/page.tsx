import { Play } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
    title: "Testimonials",
    description: "Member stories and training environments at High On Fitness Studio.",
};

export default function TestimonialsPage() {
    const members = [
        ["MEMBER 1 NAME", "Sholinganallur · [WHAT CHANGED]"],
        ["MEMBER 2 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 3 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 4 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 5 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 6 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 7 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 8 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 9 NAME", "[BRANCH] · [WHAT CHANGED]"],
        ["MEMBER 10 NAME", "[BRANCH] · [WHAT CHANGED]"],
    ];

    const written = [
        "\"I came in to get fitter, but the biggest change has been consistency. The coaching is clear, the sessions are planned, and I always know what to work on next.\"",
        "\"This is the first gym I have actually enjoyed returning to. The trainers correct your form without making you feel self-conscious, and there is space to progress at your own pace.\"",
        "\"The recovery sessions have become part of my weekly routine. I leave feeling lighter, sleep better at night, and can get back to training without rushing my body.\"",
        "\"I joined for strength training and stayed for the attention to detail. I move better now, feel more confident with the equipment, and my progress is tracked rather than guessed.\"",
        "\"Training here fits around a demanding work week. The early hours, practical nutrition guidance, and supportive group make it much easier to stay consistent.\"",
    ];

    return (
        <main className="bg-[#ede9e0] text-[#17150f]">
            <SiteHeader />
            <section className="mx-auto max-w-7xl px-5 pb-12 pt-9 sm:px-8">
                <h1 className="text-5xl font-semibold leading-[1.02]">
                    People who train here
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4e5553]">
                    Members in their own words, filmed in the room. Real names,
                    real numbers, and how long it took.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
                    {members.map(([name, detail], index) => (
                        <article key={name} className="flex min-w-0 flex-col">
                            <div className="relative aspect-[9/16] overflow-hidden bg-[#ded7c8]">
                                <span className="absolute bottom-3 left-3 text-[11px] text-[#4e5553]">
                                    Poster {index + 1}: 9:16
                                </span>
                                <button
                                    type="button"
                                    aria-label={`Play ${name}'s story`}
                                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#17150f] text-[#e0c174] shadow-lg transition-transform hover:scale-110"
                                >
                                    <Play size={19} fill="currentColor" />
                                </button>
                            </div>
                            <p className="mt-3 text-sm font-semibold">{name}</p>
                            <p className="mt-0.5 text-[11px] leading-4 text-[#4e5553]">
                                {detail}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="bg-[#17150f] px-5 py-12 text-[#ede9e0] sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-3xl font-semibold">In writing</h2>
                    <div className="mt-7 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
                        {written.map((quote, index) => (
                            <blockquote
                                key={quote}
                                className={index === 4 ? "md:col-span-2 lg:col-span-4" : ""}
                            >
                                <p className="text-[15px] leading-6">{quote}</p>
                                <footer className="mt-4 text-[11px] leading-4 text-[#b8b2a4]">
                                    [MEMBER {index + 5} NAME]<br />
                                    [BRANCH] · training since [MONTH/YEAR]
                                </footer>
                            </blockquote>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#c8a24a] px-5 py-10 text-[#17150f] sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
                    <h2 className="max-w-xl text-3xl font-semibold leading-tight">
                        Your first session is free, at either branch.
                    </h2>
                    <Link
                        href="/#trial"
                        className="inline-flex min-h-12 items-center justify-center bg-[#17150f] px-7 font-semibold text-[#ede9e0]"
                    >
                        Book a free trial
                    </Link>
                </div>
            </section>

            <SiteFooter />
        </main>
    );
}
