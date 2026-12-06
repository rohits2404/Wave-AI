import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";

const geist = Geist({
    variable: "--font-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Wave AI Agent",
    description:
        "Wave AI Is a Full-Stack Second-Brain AI Agent That Can Search The Web, Extract And Summarize Content From URLs, And Intelligently Chain Tools Together To Handle Complex Tasks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${geist.variable} ${geist.className} font-sans antialiased`}
            >
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
