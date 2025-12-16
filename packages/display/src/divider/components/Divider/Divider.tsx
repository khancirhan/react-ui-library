"use client";

import { VariantProps, cva } from "class-variance-authority";
import {
    ComponentPropsWithRef,
    ForwardedRef,
    ReactNode,
    forwardRef,
} from "react";
import { twMerge } from "tailwind-merge";

const dividerVariants = cva(
    [
        "shrink-0",
        "border-separator-color", // default color
    ],
    {
        variants: {
            orientation: {
                horizontal: "border-b w-full",
                vertical: "border-l h-full",
            },
            variant: {
                default: "border-separator-color",
                light: "border-separator-color-light",
                dark: "border-separator-color-dark",
            },
            thickness: {
                sm: "border-[0.5px]",
                md: "border",
                lg: "border-2",
            },
        },
        defaultVariants: {
            orientation: "horizontal",
            variant: "default",
            thickness: "md",
        },
    }
);

export interface DividerProps
    extends
        Omit<ComponentPropsWithRef<"div">, "children">,
        VariantProps<typeof dividerVariants> {
    /**
     * Optional label displayed in the center of the divider.
     */
    label?: ReactNode;

    /**
     * Add spacing (padding) around a labeled divider.
     */
    labelSpacing?: string;
}

const Divider = forwardRef(
    (props: DividerProps, ref: ForwardedRef<HTMLDivElement>) => {
        const {
            className,
            orientation,
            variant,
            thickness,
            label,
            labelSpacing = "px-4",
            ...rest
        } = props;

        const dividerClass = twMerge(
            dividerVariants({ orientation, variant, thickness }),
            className
        );

        // No label → simple divider
        if (!label) {
            return <div ref={ref} {...rest} className={dividerClass} />;
        }

        // Labeled Divider (like MUI)
        return (
            <div
                ref={ref}
                {...rest}
                className={twMerge(
                    "flex items-center w-full text-sm text-muted-foreground",
                    className
                )}
            >
                <div
                    className={twMerge(
                        "flex-1",
                        dividerVariants({
                            orientation: "horizontal",
                            variant,
                            thickness,
                        })
                    )}
                />
                <span className={twMerge("mx-3", labelSpacing)}>{label}</span>
                <div
                    className={twMerge(
                        "flex-1",
                        dividerVariants({
                            orientation: "horizontal",
                            variant,
                            thickness,
                        })
                    )}
                />
            </div>
        );
    }
);

Divider.displayName = "Divider";

export default Divider;
