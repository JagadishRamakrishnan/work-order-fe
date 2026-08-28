import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface DashboardLayoutProps {
    title: string;
    children: ReactNode;
}

export function DashboardLayout({
    title,
    children,
}: DashboardLayoutProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="flex h-screen bg-[#f7f9fc]">
            <Sidebar />

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <Header
                    title={title}
                    onMenuClick={() => setOpen((value) => !value)}
                    mobileMenuOpen={open}
                />

                {open && (
                    <>
                        <div
                            className="fixed inset-0 z-30 bg-ink-900/30 md:hidden"
                            onClick={() => setOpen(false)}
                        />

                        <Sidebar
                            mobile
                            onClose={() => setOpen(false)}
                        />
                    </>
                )}

                <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-7">
                    {children}
                </main>
            </div>
        </div>
    );
}