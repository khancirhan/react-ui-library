"use client";

import { Table } from "@repo/display/table";

export default function TableDemoPage() {
    const data = [
        { id: 1, name: "Hadi Khan", role: "Developer", status: "Active" },
        { id: 2, name: "Jane Doe", role: "Designer", status: "Pending" },
        { id: 3, name: "John Smith", role: "Manager", status: "Active" },
    ];

    const columns = [
        { header: "Name", cell: (row: any) => row.name },
        { header: "Role", cell: (row: any) => row.role },
        { header: "Status", cell: (row: any) => row.status },
    ];

    return (
        <div className="space-y-10">
            {/* Header */}
            <header>
                <h1 className="mb-2 text-2xl font-semibold">Table</h1>
                <p className="text-sm text-slate-300">
                    A flexible, responsive table component with variants, sticky
                    header, and loading states.
                </p>
            </header>

            {/* Default Table */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Default Table
                </h2>

                <Table data={data} columns={columns} className="mt-4" />
            </section>

            {/* Divider Table */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Divider Table
                </h2>

                <Table
                    data={data}
                    columns={columns}
                    borderStyle="divider"
                    className="mt-4"
                />
            </section>

            {/* Full Border Table */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Full Border Table
                </h2>

                <Table
                    data={data}
                    columns={columns}
                    borderStyle="full"
                    className="mt-4"
                />
            </section>

            {/* Hoverable Table */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Hoverable Rows
                </h2>

                <Table data={data} columns={columns} hover className="mt-4" />
            </section>

            {/* Sticky Header Example */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Sticky Header
                </h2>

                <Table
                    data={[...data, ...data, ...data]} // simulate long scroll
                    columns={columns}
                    stickyHeader
                    height={250}
                    className="mt-4"
                />
            </section>

            {/* Custom Row Example */}
            <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h2 className="text-sm font-medium text-slate-300">
                    Custom Row Rendering
                </h2>

                <Table
                    data={data}
                    columns={columns}
                    renderRow={(row, index) => (
                        <Table.Row key={row.id} className="hover:bg-primary/10">
                            <Table.Cell>{row.name}</Table.Cell>
                            <Table.Cell>{row.role}</Table.Cell>
                            <Table.Cell>
                                <span
                                    className={`px-2 py-1 rounded-full text-xs ${
                                        row.status === "Active"
                                            ? "bg-green-600/20 text-green-400"
                                            : "bg-yellow-600/20 text-yellow-300"
                                    }`}
                                >
                                    {row.status}
                                </span>
                            </Table.Cell>
                        </Table.Row>
                    )}
                    className="mt-4"
                />
            </section>
        </div>
    );
}
