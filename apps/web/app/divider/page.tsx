"use client";

import { Divider } from "@repo/display";

export default function DividerPage() {
    return (
        <div className="space-y-10">
            {/* Header */}
            <header className="space-y-2">
                <h1 className="text-2xl font-semibold">Divider</h1>
                <p className="text-sm text-slate-400">
                    Visual separator used to group content sections or lists.
                </p>
            </header>

            {/* Horizontal */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Horizontal
                </h2>

                <div className="space-y-4">
                    <p className="text-slate-300 text-sm">Default divider:</p>
                    <Divider />

                    <p className="text-slate-300 text-sm">Light divider:</p>
                    <Divider variant="light" />

                    <p className="text-slate-300 text-sm">Dark divider:</p>
                    <Divider variant="dark" />
                </div>
            </section>

            {/* Vertical */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-6">
                <h2 className="text-sm font-medium text-slate-300">Vertical</h2>

                <div className="flex items-center gap-6">
                    <span className="text-slate-300">Item 1</span>
                    <Divider orientation="vertical" className="h-6" />
                    <span className="text-slate-300">Item 2</span>
                    <Divider
                        orientation="vertical"
                        variant="dark"
                        className="h-6"
                    />
                    <span className="text-slate-300">Item 3</span>
                </div>
            </section>

            {/* Thickness */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Thickness
                </h2>

                <div className="space-y-4">
                    <Divider thickness="sm" />
                    <Divider thickness="md" />
                    <Divider thickness="lg" />
                </div>
            </section>

            {/* Labeled */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Labeled Divider
                </h2>

                <div className="space-y-4">
                    <Divider label="OR" />

                    <Divider label="Section Title" variant="light" />

                    <Divider
                        label="Advanced Block"
                        variant="dark"
                        thickness="lg"
                        labelSpacing="px-6"
                    />
                </div>
            </section>

            {/* Usage */}
            <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-6">
                <h2 className="mb-4 text-sm font-medium text-slate-300">
                    Usage
                </h2>
                <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                    {`import Divider from '@repo/display/components/Divider/Divider';

<Divider />

<Divider variant="light" />

<Divider orientation="vertical" className="h-6" />

<Divider thickness="lg" />

<Divider label="OR" />

<Divider
  label="Section Title"
  variant="shaded"
  thickness="sm"
  labelSpacing="px-4"
/>`}
                </pre>
            </section>
        </div>
    );
}
