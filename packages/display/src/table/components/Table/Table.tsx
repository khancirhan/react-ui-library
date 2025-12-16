"use client";

import {
    ComponentPropsWithoutRef,
    ComponentPropsWithRef,
    ForwardedRef,
    ReactNode,
    forwardRef,
} from "react";
import { VariantProps, cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

/* ─────────────────────────────────────
   Variants (border style + hover)
────────────────────────────────────── */
const tableVariants = cva(
    ["app-table", "table w-full bg-card-color rounded-lg text-sm"],
    {
        variants: {
            borderStyle: {
                default: "table-default",
                divider: "table-divider",
                full: "table-bordered",
            },
            hover: {
                true: "table-hover",
                false: "",
            },
        },
        defaultVariants: {
            borderStyle: "default",
            hover: false,
        },
    }
);

/* ─────────────────────────────────────
   Row Component
────────────────────────────────────── */
export interface TableRowProps extends ComponentPropsWithRef<"tr"> {}

const TableRow = forwardRef(
    (props: TableRowProps, ref: ForwardedRef<HTMLTableRowElement>) => {
        const { className, children, ...rest } = props;

        return (
            <tr {...rest} ref={ref} className={twMerge("app-tr", className)}>
                {children}
            </tr>
        );
    }
);

/* ─────────────────────────────────────
   Cell Component
────────────────────────────────────── */
export interface TableCellProps extends ComponentPropsWithRef<"td"> {}

const TableCell = forwardRef(
    (props: TableCellProps, ref: ForwardedRef<HTMLTableCellElement>) => {
        const { className, children, ...rest } = props;

        return (
            <td
                {...rest}
                ref={ref}
                className={twMerge(
                    "app-td p-5 font-medium align-middle",
                    className
                )}
            >
                {children}
            </td>
        );
    }
);

/* Types for consumer */
interface ID {
    id: string | number;
}

interface _ID {
    _id: string | number;
}

interface ColumnHelper<T> {
    header: ReactNode;
    cell?: (row: T, index: number) => ReactNode;
}

/* ─────────────────────────────────────
   Table Component
────────────────────────────────────── */
export interface TableProps<T>
    extends
        ComponentPropsWithoutRef<"table">,
        VariantProps<typeof tableVariants> {
    data: T[];
    columns: ColumnHelper<T>[];
    height?: number | string;
    isLoading?: boolean;
    stickyHeader?: boolean;
    fallback?: ReactNode;
    renderRow?: (row: T, index: number) => ReactNode;
}

const Table = <T extends ID | _ID>(
    props: TableProps<T> & {
        Row?: typeof TableRow;
        Cell?: typeof TableCell;
    }
) => {
    const {
        data,
        columns,
        renderRow,
        borderStyle,
        hover,
        className,
        height,
        isLoading,
        stickyHeader,
        fallback = "No data found",
        ...rest
    } = props;

    return (
        <div
            className="overflow-x-auto overflow-y-auto rounded-lg"
            style={{ height }}
        >
            <table
                {...rest}
                className={twMerge(
                    tableVariants({ borderStyle, hover }),
                    className
                )}
            >
                <thead className="app-thead">
                    <TableRow>
                        {columns.map((column, i) => (
                            <th
                                key={i}
                                className={twMerge(
                                    "app-th p-5 font-normal text-xs text-left text-grayscale-500",
                                    stickyHeader &&
                                        "sticky top-0 z-[1] bg-card-color"
                                )}
                            >
                                {column.header}
                            </th>
                        ))}
                    </TableRow>
                </thead>

                <tbody className="app-tbody">
                    {/* Loading */}
                    {isLoading && (
                        <TableRow className="no-hover">
                            <TableCell
                                colSpan={columns.length}
                                className="py-10 text-center text-grayscale-500"
                            >
                                <div className="animate-pulse">Loading…</div>
                            </TableCell>
                        </TableRow>
                    )}

                    {/* Data */}
                    {!isLoading &&
                        data.map((row, index) =>
                            renderRow ? (
                                renderRow(row, index)
                            ) : (
                                <TableRow
                                    key={(row as _ID)._id || (row as ID).id}
                                >
                                    {columns.map((col, colIndex) => (
                                        <TableCell key={colIndex}>
                                            {col.cell
                                                ? col.cell(row, index)
                                                : null}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            )
                        )}

                    {/* Empty state */}
                    {!isLoading && data.length === 0 && (
                        <TableRow className="no-hover">
                            <TableCell
                                colSpan={columns.length}
                                className="py-10 text-center text-grayscale-500"
                            >
                                {fallback}
                            </TableCell>
                        </TableRow>
                    )}
                </tbody>
            </table>
        </div>
    );
};

Table.Row = TableRow;
Table.Cell = TableCell;

export default Table;
