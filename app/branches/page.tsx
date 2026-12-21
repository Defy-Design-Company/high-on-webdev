import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
    title: "Branches",
    description: "Explore High On Fitness Studio branches on Rajiv Gandhi Salai.",
};

export default function BranchesPage() {
    return (
        <main className="bg-[#ede9e0] text-[#17150f]">
            <SiteHeader />
            <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9c7a2e]">Two locations</p>
                <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl">
                    Two branches on OMR.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4e5553]">
                    Same coaching standard, with more than one way to train.
                    Choose the location that is easiest for you.
                </p>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <article className="bg-[#e4dfd4]">
                        <div className="relative aspect-[16/10] bg-[#ded7c8]">
                            <span className="absolute bottom-4 left-4 text-xs text-[#4e5553]">
                                Sholinganallur main floor · Photo 16:10
                            </span>
                        </div>
                        <div className="p-6">
                            <h2 className="text-3xl font-semibold">Sholinganallur</h2>
                            <p className="mt-3 text-sm leading-6 text-[#4e5553]">
                                2nd Floor, SRJ Tower, No 26B, Rajiv Gandhi Salai,
                                OMR, Chennai 600119
                            </p>
                            <p className="mt-3 text-sm font-medium">
                                Open 5.30am to 10pm · Free parking
                            </p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=High%20On%20Fitness%20Studio%20Sholinganallur"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 border-b-2 border-[#c8a24a] pb-1 text-sm font-semibold"
                            >
                                Get directions <ArrowRight size={15} />
                            </a>
                        </div>
                    </article>

                    <article className="bg-[#e4dfd4]">
                        <div className="relative aspect-[16/10] bg-[#ded7c8]">
                            <span className="absolute bottom-4 left-4 text-xs text-[#4e5553]">
                                Karapakkam main floor · Photo 16:10
                            </span>
                        </div>
                        <div className="p-6">
                            <h2 className="text-3xl font-semibold">Karapakkam</h2>
                            <p className="mt-3 text-sm leading-6 text-[#4e5553]">
                                High On branch on Rajiv Gandhi Salai. Contact us
                                for the latest address and opening hours.
                            </p>
                            <a
                                href="https://wa.me/919445577662?text=Hi%20High%20On!%20Please%20share%20the%20Karapakkam%20branch%20details."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 border-b-2 border-[#c8a24a] pb-1 text-sm font-semibold"
                            >
                                Ask for details <ArrowRight size={15} />
                            </a>
                        </div>
                    </article>
                </div>
            </section>

            <section className="bg-[#17150f] px-5 py-12 text-[#ede9e0] sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
                    <div>
                        <h2 className="text-3xl font-semibold">Not sure which one?</h2>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#b8b2a4]">
                            Ask the team for the closest location and book one
                            free introductory session.
                        </p>
                    </div>
                    <Link href="/#trial" className="inline-flex min-h-12 items-center bg-[#c8a24a] px-7 font-semibold text-[#17150f]">
                        Book a free trial
                    </Link>
                </div>
            </section>
            <SiteFooter />
        </main>
    );
}
