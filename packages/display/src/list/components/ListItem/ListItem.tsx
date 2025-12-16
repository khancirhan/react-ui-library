"use client";
import { VariantProps, cva } from "class-variance-authority";
import { ComponentPropsWithRef, ForwardedRef, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

const listItemVariants = cva(
    ["flex items-center gap-2 text-sm font-medium px-4 py-2 outline-none"],
    {
        variants: {
            hover: {
                true: "cursor-pointer transition-colors duration-200 hover:bg-primary/5",
                false: "",
            },
            active: {
                true: "bg-primary/5 text-primary",
                false: "",
            },
            disabled: {
                true: "opacity-50 hover:bg-transparent cursor-not-allowed",
                false: "",
            },
        },
        defaultVariants: {
            hover: true,
            active: false,
            disabled: false,
        },
    }
);

export interface ListItemProps
    extends
        ComponentPropsWithRef<"li">,
        VariantProps<typeof listItemVariants> {}

const ListItem = forwardRef(
    (props: ListItemProps, ref: ForwardedRef<HTMLLIElement>) => {
        const { children, hover, active, disabled, className, ...rest } = props;

        return (
            <li
                {...rest}
                ref={ref}
                className={twMerge(
                    listItemVariants({ hover, active, disabled, className })
                )}
            >
                {children}
            </li>
        );
    }
);

export default ListItem;
