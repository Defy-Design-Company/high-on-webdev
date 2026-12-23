"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function SiteHeader({ dark = false }: { dark?: boolean }) {
    const [open, setOpen] = useState(false);

    return (
        <header className={`relative z-40 border-b ${dark ? "border-[#2a3940] bg-[#121a1e] text-[#e6ebec]" : "border-[#d3ccbd] bg-[#ede9e0] text-[#17150f]"}`}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
                <Link href="/" aria-label="High On Fitness Studio home">
                    {dark ? (
                        <div className="flex h-[34px] w-[150px] items-center justify-center bg-[#1e2a30] text-[11px] text-[#9fafb6]">
                            Recovery HO logo
                        </div>
                    ) : (
                        <div className="flex h-[34px] w-[150px] items-center justify-center bg-[#e2dcd0] text-[11px] text-[#4e5553]">
                            High On logo
                        </div>
                    )}
                </Link>
                <button
                    type="button"
                    className="flex h-11 w-11 items-center justify-center border border-current md:hidden"
                    aria-expanded={open}
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
                <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
                    <Link href="/" className="hover:opacity-70">Home</Link>
                    <Link href="/branches" className="hover:opacity-70">Branches</Link>
                    <Link href="/about" className="hover:opacity-70">About</Link>
                    <Link href="/testimonials" className="hover:opacity-70">Testimonials</Link>
                    <Link href="/recovery" className="hover:opacity-70">Recovery HO</Link>
                    <Link href="/#trial" className={`flex min-h-11 items-center px-5 font-semibold ${dark ? "bg-[#a8c6d4] text-[#121a1e]" : "bg-[#17150f] text-[#ede9e0]"}`}>
                        Book a free trial
                    </Link>
                </nav>
            </div>
            {open && (
                <nav className={`absolute left-0 right-0 top-full flex flex-col border-b px-5 py-3 md:hidden ${dark ? "border-[#2a3940] bg-[#121a1e]" : "border-[#d3ccbd] bg-[#ede9e0]"}`}>
                    {[
                        ["Home", "/"],
                        ["Branches", "/branches"],
                        ["About", "/about"],
                        ["Testimonials", "/testimonials"],
                        ["Recovery HO", "/recovery"],
                        ["Book a free trial", "/#trial"],
                    ].map(([label, href]) => (
                        <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center">
                            {label}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
    );
}
