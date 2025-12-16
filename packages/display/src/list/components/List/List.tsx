"use client";
import { VariantProps, cva } from "class-variance-authority";
import { ComponentPropsWithRef, ForwardedRef, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

const listVariants = cva(["rounded-lg py-2 empty:hidden"], {
    variants: {
        divider: {
            true: "divide-y divide-separator-color-light",
            false: "",
        },
        autoScroll: {
            true: "overflow-y-auto",
            false: "",
        },
    },
    defaultVariants: {
        divider: false,
        autoScroll: true,
    },
});

export interface ListProps
    extends ComponentPropsWithRef<"ul">, VariantProps<typeof listVariants> {}

const List = forwardRef(
    (props: ListProps, ref: ForwardedRef<HTMLUListElement>) => {
        const { children, divider, autoScroll, className, ...rest } = props;

        return (
            <ul
                {...rest}
                ref={ref}
                className={twMerge(
                    listVariants({ divider, autoScroll, className })
                )}
            >
                {children}
            </ul>
        );
    }
);

export default List;
