import { MainContent } from "@/components/dashboard/main-content";
import { NoteDialog } from "@/components/note-dialog";
import { AppSidebar } from "@/components/sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { RiLoader5Fill } from "@remixicon/react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import React, { Suspense } from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return redirect("/sign-in");
    }

    return (
        <Suspense
            fallback={
                <div className="flex items-center justify-center h-screen">
                    <RiLoader5Fill className="w-16 h-16 animate-spin text-primary" />
                </div>
            }
        >
            <NuqsAdapter>
                <SidebarProvider>
                    <AppSidebar />
                    <SidebarInset className="relative overflow-x-hidden pt-0">
                        <MainContent>{children}</MainContent>
                        <NoteDialog />
                    </SidebarInset>
                </SidebarProvider>
            </NuqsAdapter>
        </Suspense>
    );
};

export default DashboardLayout;
