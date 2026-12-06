"use client";

import { ReactNode } from "react";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "sonner";

interface Props {
    children: ReactNode;
}

export const Providers = ({ children }: Props) => {
    return (
        <QueryProvider>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                {children}
                <Toaster position="bottom-right" duration={3000} richColors />
            </ThemeProvider>
        </QueryProvider>
    );
};
