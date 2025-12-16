"use client";

import { Chip } from "@repo/display";
import { AlertCircle, CheckCircle, Info, Star } from "lucide-react";

export default function ChipPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="space-y-2">
                <h1 className="text-2xl font-semibold">Chip</h1>
                <p className="text-sm text-slate-400">
                    Small, rounded labels with variants, sizes, icons, and
                    delete actions.
                </p>
            </header>

            {/* Default Variant */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Default Variant
                </h2>

                <div className="flex flex-wrap gap-3">
                    <Chip label="Primary" />
                    <Chip label="Secondary" color="secondary" />
                    <Chip label="Success" color="success" />
                    <Chip label="Danger" color="danger" />
                    <Chip label="Warning" color="warning" />
                    <Chip label="Inherit" color="inherit" />
                </div>
            </section>

            {/* Shaded Variant */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Shaded Variant
                </h2>

                <div className="flex flex-wrap gap-3">
                    <Chip label="Primary" variant="shaded" />
                    <Chip
                        label="Secondary"
                        variant="shaded"
                        color="secondary"
                    />
                    <Chip label="Success" variant="shaded" color="success" />
                    <Chip label="Danger" variant="shaded" color="danger" />
                    <Chip label="Warning" variant="shaded" color="warning" />
                </div>
            </section>

            {/* Outlined Variant */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Outlined Variant
                </h2>

                <div className="flex flex-wrap gap-3">
                    <Chip label="Primary" variant="outlined" />
                    <Chip
                        label="Secondary"
                        variant="outlined"
                        color="secondary"
                    />
                    <Chip label="Success" variant="outlined" color="success" />
                    <Chip label="Danger" variant="outlined" color="danger" />
                    <Chip label="Warning" variant="outlined" color="warning" />
                </div>
            </section>

            {/* Sizes */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">Sizes</h2>

                <div className="flex flex-wrap items-center gap-4">
                    <Chip label="Small" size="sm" />
                    <Chip label="Normal" size="normal" />
                    <Chip label="Large" size="lg" />
                </div>
            </section>

            {/* Icons */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    With Icons
                </h2>

                <div className="flex flex-wrap items-center gap-4">
                    <Chip
                        label="Info"
                        icon={<Info size={14} />}
                        variant="shaded"
                    />
                    <Chip
                        label="Success"
                        icon={<CheckCircle size={14} />}
                        color="success"
                        variant="shaded"
                    />
                    <Chip
                        label="Starred"
                        icon={<Star size={14} />}
                        color="warning"
                        variant="shaded"
                    />
                    <Chip
                        label="Alert"
                        icon={<AlertCircle size={14} />}
                        color="danger"
                        variant="shaded"
                    />
                </div>
            </section>

            {/* With Delete Action */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    With Delete Action
                </h2>

                <div className="flex flex-wrap gap-4">
                    <Chip
                        label="Removable"
                        onDelete={() => console.log("Deleted!")}
                    />
                    <Chip
                        label="Tag"
                        color="secondary"
                        variant="shaded"
                        onDelete={() => {}}
                    />
                </div>
            </section>

            {/* Usage Code */}
            <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-6">
                <h2 className="mb-4 text-sm font-medium text-slate-300">
                    Usage
                </h2>

                <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                    {`import Chip from '@repo/display/components/Chip/Chip';

<Chip label="Primary" />
<Chip label="Secondary" color="secondary" />
<Chip label="Success" color="success" variant="shaded" />
<Chip label="Small" size="sm" />
<Chip label="Info" icon={<Info />} />
<Chip label="Removable" onDelete={() => {}} />`}
                </pre>
            </section>
        </div>
    );
}
