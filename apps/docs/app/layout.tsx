// apps/docs/app/layout.tsx
import "./globals.css";
import type { ReactNode } from "react";
import Link from "next/link";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-[var(--background)] text-[var(--foreground)]">
                {/* This wrapper is CRITICAL */}
                <div className="flex min-h-screen">
                    {/* LEFT SIDEBAR */}
                    <aside className="w-64 bg-neutral-900 text-white p-4 border-r border-neutral-800">
                        <div className="text-xl font-semibold mb-6">
                            UI Library
                        </div>

                        <nav className="space-y-2">
                            <Link
                                href="/avatar"
                                className="block p-2 hover:bg-neutral-800 rounded"
                            >
                                Avatar
                            </Link>
                            <Link
                                href="/test"
                                className="block p-2 hover:bg-neutral-800 rounded"
                            >
                                Test
                            </Link>
                        </nav>
                    </aside>

                    {/* RIGHT SIDE CONTENT */}
                    <main className="flex-1 flex justify-center items-start p-8">
                        <div className="w-full max-w-4xl">{children}</div>
                    </main>
                </div>
            </body>
        </html>
    );
}
