"use client";

import { Badge } from "@repo/display";
import { CheckCircle2, Info, AlertTriangle, XCircle } from "lucide-react";

export default function BadgePage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="space-y-2">
                <h1 className="text-2xl font-semibold">Badge</h1>
                <p className="text-sm text-slate-400">
                    Small status labels used to highlight states, counts, or
                    metadata.
                </p>
            </header>

            {/* Default (solid) */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Default (solid)
                </h2>

                <div className="flex flex-wrap gap-3">
                    <Badge>Primary</Badge>
                    <Badge color="secondary">Secondary</Badge>
                    <Badge color="success">Success</Badge>
                    <Badge color="danger">Danger</Badge>
                    <Badge color="warning">Warning</Badge>
                    <Badge color="inherit">Inherit</Badge>
                </div>
            </section>

            {/* Shaded */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Shaded (uses{" "}
                    <code className="font-mono text-[11px]">
                        shaded-elevation
                    </code>
                    )
                </h2>

                <div className="flex flex-wrap gap-3">
                    <Badge variant="shaded">Primary</Badge>
                    <Badge color="secondary" variant="shaded">
                        Secondary
                    </Badge>
                    <Badge color="success" variant="shaded">
                        Success
                    </Badge>
                    <Badge color="danger" variant="shaded">
                        Danger
                    </Badge>
                    <Badge color="warning" variant="shaded">
                        Warning
                    </Badge>
                </div>
            </section>

            {/* Outlined */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">Outlined</h2>

                <div className="flex flex-wrap gap-3">
                    <Badge variant="outlined">Primary</Badge>
                    <Badge color="secondary" variant="outlined">
                        Secondary
                    </Badge>
                    <Badge color="success" variant="outlined">
                        Success
                    </Badge>
                    <Badge color="danger" variant="outlined">
                        Danger
                    </Badge>
                    <Badge color="warning" variant="outlined">
                        Warning
                    </Badge>
                </div>
            </section>

            {/* Sizes */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">Sizes</h2>

                <div className="flex flex-wrap items-center gap-4">
                    <Badge size="sm">Small</Badge>
                    <Badge size="normal">Normal</Badge>
                    <Badge size="lg">Large</Badge>
                </div>
            </section>

            {/* With icons */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    With icons
                </h2>

                <div className="flex flex-wrap items-center gap-4">
                    <Badge variant="shaded" icon={<Info size={12} />}>
                        Info
                    </Badge>

                    <Badge
                        color="success"
                        variant="shaded"
                        icon={<CheckCircle2 size={12} />}
                    >
                        Success
                    </Badge>

                    <Badge
                        color="warning"
                        variant="shaded"
                        icon={<AlertTriangle size={12} />}
                    >
                        Warning
                    </Badge>

                    <Badge
                        color="danger"
                        variant="shaded"
                        icon={<XCircle size={12} />}
                    >
                        Error
                    </Badge>
                </div>
            </section>

            {/* Usage */}
            <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-6">
                <h2 className="mb-4 text-sm font-medium text-slate-300">
                    Usage
                </h2>

                <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                    {`import Badge from '@repo/display/components/Badge/Badge';

<Badge>Primary</Badge>
<Badge color="secondary">Secondary</Badge>
<Badge color="success" variant="shaded">Success</Badge>
<Badge color="danger" variant="outlined">Error</Badge>
<Badge size="sm">Small</Badge>
<Badge
  color="success"
  variant="shaded"
  icon={<CheckCircle2 size={12} />}
>
  Deployed
</Badge>`}
                </pre>
            </section>
        </div>
    );
}
