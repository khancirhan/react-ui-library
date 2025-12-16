import "./globals.css";
import type { ReactNode } from "react";
import SideNav from "../components/SideNav";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-[var(--background)] text-[var(--foreground)]">
                <div className="flex min-h-screen">
                    {/* LEFT SIDEBAR */}
                    <aside className="fixed left-0 top-0 w-64 h-screen bg-neutral-900 text-white border-r border-neutral-800 p-2 overflow-y-auto">
                        <div className="mb-4 px-3 text-xl font-semibold">
                            UI Library
                        </div>

                        <SideNav />
                    </aside>

                    {/* RIGHT CONTENT */}
                    <main className="ml-64 flex-1 flex items-center justify-center p-8">
                        <div className="w-full max-w-4xl">{children}</div>
                    </main>
                </div>
            </body>
        </html>
    );
}
