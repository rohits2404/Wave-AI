"use client";

import { cn } from "@/lib/utils";
import { Logo } from "../logo";
import Link from "next/link";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import { ArrowRight } from "lucide-react";

export function Navbar() {
    return (
        <header>
            <nav
                className={cn(
                    "mx-auto mt-px flex items-center justify-between gap-3",
                    "rounded-full border bg-white/70 px-4 py-2 shadow-sm backdrop-blur-md",
                    "dark:bg-black/30",
                )}
                aria-label="Primary"
            >
                <Logo url="/" />
                <ul className="hidden items-center gap-6 text-sm xl:text-base font-normal md:flex">
                    <li>
                        <Link
                            href="#pricing"
                            className="transition-colors hover:text-foreground"
                        >
                            Pricing
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="#features"
                            className="transition-colors hover:text-foreground"
                        >
                            Features
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="#how-it-works"
                            className="transition-colors hover:text-foreground"
                        >
                            Blog
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="#how-it-works"
                            className="transition-colors hover:text-foreground"
                        >
                            Contact Us
                        </Link>
                    </li>
                </ul>

                <div className="flex items-center gap-2">
                    <Link
                        href="/sign-in"
                        className="hidden text-sm transition-colors hover:text-foreground md:inline"
                    >
                        Sign In
                    </Link>
                    <Link href="/sign-up" aria-label="Try WaveAI for free">
                        <HoverBorderGradient
                            containerClassName="rounded-full"
                            as="button"
                            className="flex items-center justify-center gap-2 px-4 py-2 cursor-pointer"
                        >
                            <span>Try WaveAI For Free</span>
                            <ArrowRight className="h-4 w-4" />
                        </HoverBorderGradient>
                    </Link>
                </div>
            </nav>
        </header>
    );
}
