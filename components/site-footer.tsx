import Link from "next/link";

export function SiteFooter({ dark = false }: { dark?: boolean }) {
    const background = dark ? "bg-[#121a1e] text-[#e6ebec]" : "bg-[#17150f] text-[#ede9e0]";
    const muted = dark ? "text-[#9fafb6]" : "text-[#b8b2a4]";

    return (
        <footer className={background}>
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    {dark ? (
                        <div className="flex h-[34px] w-[150px] items-center justify-center bg-[#1e2a30] text-[11px] text-[#9fafb6]">
                            Recovery HO logo
                        </div>
                    ) : (
                        <div className="flex h-[34px] w-[150px] items-center justify-center bg-[#2a261c] text-[11px] text-[#9a9486]">
                            High On logo
                        </div>
                    )}
                    <p className={`mt-5 max-w-xs text-sm leading-6 ${muted}`}>
                        Strength, conditioning and recovery on Rajiv Gandhi Salai. Coached by Deena Dhayalan.
                    </p>
                </div>
                <div>
                    <h2 className="font-semibold">Sholinganallur</h2>
                    <p className={`mt-3 text-sm leading-6 ${muted}`}>
                        2nd Floor, SRJ Tower, No 26B<br />
                        Rajiv Gandhi Salai, OMR<br />
                        Chennai, Tamil Nadu 600119
                    </p>
                    <a href="tel:+919445577662" className="mt-3 inline-block text-sm text-[#e0c174]">+91 94455 77662</a>
                </div>
                <div>
                    <h2 className="font-semibold">Explore</h2>
                    <div className={`mt-3 flex flex-col gap-3 text-sm ${muted}`}>
                        <Link href="/about">About</Link>
                        <Link href="/branches">Branches</Link>
                        <Link href="/testimonials">Testimonials</Link>
                        <Link href="/recovery">Recovery HO</Link>
                        <a href="https://www.instagram.com/high.on_fitness/" target="_blank" rel="noopener noreferrer">Instagram</a>
                    </div>
                </div>
                <div>
                    <h2 className="font-semibold">Start with one free session</h2>
                    <p className={`mt-3 text-sm leading-6 ${muted}`}>No card, no commitment.</p>
                    <a href="https://wa.me/919445577662?text=Hi%20High%20On!%20I'd%20like%20to%20book%20a%20free%20trial." target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center bg-[#c8a24a] px-5 text-sm font-semibold text-[#17150f]">
                        Book on WhatsApp
                    </a>
                </div>
            </div>
            <div className={`border-t ${dark ? "border-[#2a3940]" : "border-[#33301f]"}`}>
                <div className={`mx-auto flex max-w-7xl justify-between px-5 py-5 text-xs sm:px-8 ${muted}`}>
                    <p>© {new Date().getFullYear()} High On Fitness Studio</p>
                    <p>All rights reserved</p>
                </div>
            </div>
        </footer>
    );
}
