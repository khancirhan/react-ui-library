// apps/docs/app/avatar/page.tsx
"use client";

import { Avatar, AvatarGroup } from "@repo/display"; // your package

export default function AvatarPage() {
    const avatars = [
        { src: undefined, alt: "Hadi Khan" },
        { src: undefined, alt: "Jane Doe" },
        { src: undefined, alt: "John Smith" },
        { src: undefined, alt: "Mary Johnson" },
        { src: undefined, alt: "Extra Person" },
    ];

    return (
        <div className="space-y-6">
            <header>
                <h1 className="mb-2 text-2xl font-semibold">Avatar</h1>
                <p className="text-sm text-slate-300">
                    Circular avatar with initials fallback, plus avatar groups.
                </p>
            </header>

            {/* Single avatar preview */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Single Avatar
                </h2>

                <div className="flex items-center gap-4">
                    <Avatar alt="Hadi Khan" />
                    <Avatar
                        alt="Jane Doe"
                        bgColor="#111827"
                        textColor="#F9FAFB"
                    />
                </div>
            </section>

            {/* Avatar group preview */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Avatar Group
                </h2>

                <AvatarGroup avatars={avatars} initialsOnly />
            </section>

            {/* Usage code */}
            <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-6">
                <h2 className="mb-4 text-sm font-medium text-slate-300">
                    Usage
                </h2>

                <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                    {`import { Avatar, AvatarGroup } from '@repo/display';

<Avatar alt="Hadi Khan" />

<AvatarGroup
  avatars={[
    { alt: 'Hadi Khan' },
    { alt: 'Jane Doe' },
    { alt: 'John Smith' },
    { alt: 'Mary Johnson' },
    { alt: 'Extra Person' },
  ]}
  initialsOnly
/>`}
                </pre>
            </section>
        </div>
    );
}
