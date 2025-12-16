"use client";

import { List, ListItem } from "@repo/display";
import { CheckCircle2, Circle, Lock, Star } from "lucide-react";

export default function ListPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <header className="space-y-2">
                <h1 className="text-2xl font-semibold">List</h1>
                <p className="text-sm text-slate-400">
                    Vertical list container with optional dividers, scroll
                    behavior, and interactive list items.
                </p>
            </header>

            {/* Basic list */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Basic list
                </h2>
                <p className="text-xs text-slate-400">
                    A simple list with interactive items. By default, items are
                    hoverable.
                </p>

                <List className="bg-slate-950/40">
                    <ListItem>Dashboard</ListItem>
                    <ListItem>Projects</ListItem>
                    <ListItem>Team</ListItem>
                    <ListItem>Settings</ListItem>
                </List>
            </section>

            {/* List with dividers */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    With dividers
                </h2>
                <p className="text-xs text-slate-400">
                    Enable visual separation between items using the{" "}
                    <code className="font-mono text-[11px]">divider</code> prop.
                </p>

                <List divider className="bg-slate-950/40">
                    <ListItem>Profile</ListItem>
                    <ListItem>Notifications</ListItem>
                    <ListItem>Billing</ListItem>
                    <ListItem>Security</ListItem>
                </List>
            </section>

            {/* Scrollable list */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    Scrollable list
                </h2>
                <p className="text-xs text-slate-400">
                    Set a max height and use{" "}
                    <code className="font-mono text-[11px]">autoScroll</code> to
                    scroll overflowing content.
                </p>

                <List divider autoScroll className="max-h-40 bg-slate-950/40">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <ListItem key={i}>Item {i + 1}</ListItem>
                    ))}
                </List>
            </section>

            {/* States: active / disabled */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">States</h2>
                <p className="text-xs text-slate-400">
                    Use <code className="font-mono text-[11px]">active</code>{" "}
                    and <code className="font-mono text-[11px]">disabled</code>{" "}
                    for navigation lists.
                </p>

                <List divider className="bg-slate-950/40">
                    <ListItem active>
                        <CheckCircle2 size={14} className="text-primary" />
                        Active item
                    </ListItem>
                    <ListItem>
                        <Circle size={14} className="text-slate-500" />
                        Normal item
                    </ListItem>
                    <ListItem disabled>
                        <Lock size={14} className="text-slate-500" />
                        Disabled item
                    </ListItem>
                </List>
            </section>

            {/* List with icons / metadata */}
            <section className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/60 p-6">
                <h2 className="text-sm font-medium text-slate-300">
                    With icons & metadata
                </h2>
                <p className="text-xs text-slate-400">
                    List items support arbitrary content: icons, secondary text,
                    badges, etc.
                </p>

                <List divider className="bg-slate-950/40">
                    <ListItem>
                        <Star size={14} className="text-yellow-400" />
                        <span className="flex-1">Starred project</span>
                        <span className="text-[11px] text-slate-400">
                            Updated 2h ago
                        </span>
                    </ListItem>
                    <ListItem>
                        <Circle size={14} className="text-emerald-400" />
                        <span className="flex-1">Live deployment</span>
                        <span className="text-[11px] text-emerald-400">
                            Healthy
                        </span>
                    </ListItem>
                    <ListItem>
                        <Circle size={14} className="text-slate-500" />
                        <span className="flex-1">Staging environment</span>
                        <span className="text-[11px] text-slate-500">Idle</span>
                    </ListItem>
                </List>
            </section>

            {/* Usage */}
            <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-6">
                <h2 className="mb-4 text-sm font-medium text-slate-300">
                    Usage
                </h2>

                <pre className="overflow-x-auto rounded-md bg-slate-900 p-4 text-xs text-slate-100">
                    {`import List from '@repo/display/components/List/List';
import ListItem from '@repo/display/components/List/ListItem';

<List divider autoScroll className="max-h-40">
  <ListItem>Item 1</ListItem>
  <ListItem active>Active item</ListItem>
  <ListItem disabled>Disabled item</ListItem>
</List>`}
                </pre>
            </section>
        </div>
    );
}
