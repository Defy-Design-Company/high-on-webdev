import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
    title: "About",
    description: "Meet Deena Dhayalan and the coaching approach behind High On Fitness Studio.",
};

export default function AboutPage() {
    return (
        <main className="bg-[#ede9e0] text-[#17150f]">
            <SiteHeader />
            <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#ded7c8]">
                    <span className="absolute bottom-5 left-5 text-xs text-[#4e5553]">
                        Deena, coaching · Photo 4:5
                    </span>
                </div>
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9c7a2e]">
                        Founder &amp; Head Coach
                    </p>
                    <h1 className="mt-4 text-5xl font-semibold leading-[1.02] sm:text-6xl">
                        One coach built this, and still runs the floor.
                    </h1>
                    <p className="mt-7 max-w-2xl text-lg leading-8 text-[#4e5553]">
                        Deena Dhayalan is a certified fitness trainer and
                        nutrition coach. He founded High On to give people on
                        OMR structured training, expert coaching and a clear
                        way to improve.
                    </p>
                    <blockquote className="mt-8 border-l-[3px] border-[#c8a24a] pl-5 text-xl font-medium leading-8">
                        “Fitness is not just about working out. It is about
                        building a better version of yourself every day.”
                    </blockquote>
                </div>
            </section>

            <section className="bg-[#17150f] px-5 py-14 text-[#ede9e0] sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <h2 className="max-w-xl text-4xl font-semibold leading-tight">
                        Two rooms, because people train differently.
                    </h2>
                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        {[
                            ["Light", "Photo 3:2 · The light room, same angle", "Daylight, open floor and mirrors for technique work and clear movement."],
                            ["Dark", "Photo 3:2 · The dark room, same angle", "Low light and heavy iron for focused, high-intensity sessions."],
                        ].map(([name, placeholder, text]) => (
                            <article key={name}>
                                <div className="relative aspect-[3/2] overflow-hidden bg-[#2a261c]">
                                    <span className="absolute bottom-4 left-4 text-xs text-[#b8b2a4]">
                                        {placeholder}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-xl font-semibold">{name}</h3>
                                <p className="mt-2 text-sm leading-6 text-[#b8b2a4]">{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#c8a24a] px-5 py-10 text-[#17150f] sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
                    <h2 className="max-w-xl text-3xl font-semibold">Come and meet the team before you decide.</h2>
                    <Link href="/#trial" className="inline-flex min-h-12 items-center gap-2 bg-[#17150f] px-7 font-semibold text-[#ede9e0]">
                        Book a free trial <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}
