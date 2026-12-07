import { AppPreview } from "@/components/web/app-preview";
import { Hero } from "@/components/web/hero";
import { Navbar } from "@/components/web/nav-bar";
import React from "react";

const LandingPage = () => {
    return (
        <main className="min-h-dvh w-full relative">
            <div
                className="
    absolute inset-0 z-0
    bg-[radial-gradient(125%_125%_at_50%_90%,#ffffff_40%,#10b981_100%)]
    dark:bg-[radial-gradient(125%_125%_at_50%_90%,#0f172a_40%,#10b981_100%)]
  "
            >
                <div
                    className="absolute inset-0 dark:hidden"
                    style={{
                        backgroundImage: `
        linear-gradient(to right, rgba(226,232,240,0.2) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(226,232,240,0.2) 1px, transparent 1px)
      `,
                        backgroundSize: "60px 60px",
                        WebkitMaskImage:
                            "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.9) 70%, transparent 100%)",
                        maskImage:
                            "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.9) 70%, transparent 100%)",
                    }}
                />
                <div
                    className="absolute inset-0 hidden dark:block"
                    style={{
                        backgroundImage: `
        linear-gradient(to right, rgba(51,65,85,0.25) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(51,65,85,0.25) 1px, transparent 1px)
      `,
                        backgroundSize: "60px 60px",
                        WebkitMaskImage:
                            "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.85) 65%, transparent 100%)",
                        maskImage:
                            "radial-gradient(circle at 50% 40%, rgba(0,0,0,0.85) 65%, transparent 100%)",
                    }}
                />
            </div>
            <div className="relative">
                <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
                    <Navbar />
                    <Hero />
                    <AppPreview />
                </div>
            </div>
        </main>
    );
};

export default LandingPage;
