"use client";

import {
    ComponentPropsWithRef,
    ForwardedRef,
    ReactNode,
    forwardRef,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const badgeVariants = cva(
    [
        "inline-flex items-center justify-center rounded-full border",
        "font-medium whitespace-nowrap leading-none",
        "px-2 py-0.5 text-[11px]",
        "transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "focus-visible:ring-primary/40 focus-visible:ring-offset-background",
        "disabled:opacity-60 disabled:pointer-events-none",
    ],
    {
        variants: {
            color: {
                primary: [],
                secondary: [],
                success: [],
                danger: [],
                warning: [],
                inherit: [],
            },
            variant: {
                default: [], // solid
                shaded: ["shaded-elevation"], // uses your global class
                outlined: [],
            },
            size: {
                sm: ["text-[10px] px-1.5 py-[2px]"],
                normal: ["text-[11px] px-2 py-0.5"],
                lg: ["text-xs px-2.5 py-[5px]"],
            },
        },
        compoundVariants: [
            // Solid / default
            {
                color: "primary",
                variant: "default",
                className: [
                    "bg-primary",
                    "text-primary-contrast",
                    "border-transparent",
                ],
            },
            {
                color: "secondary",
                variant: "default",
                className: [
                    "bg-secondary",
                    "text-secondary-contrast",
                    "border-transparent",
                ],
            },
            {
                color: "success",
                variant: "default",
                className: [
                    "bg-success",
                    "text-success-contrast",
                    "border-transparent",
                ],
            },
            {
                color: "danger",
                variant: "default",
                className: [
                    "bg-danger",
                    "text-danger-contrast",
                    "border-transparent",
                ],
            },
            {
                color: "warning",
                variant: "default",
                className: [
                    "bg-warning",
                    "text-warning-contrast",
                    "border-transparent",
                ],
            },
            {
                color: "inherit",
                variant: "default",
                className: ["bg-inherit", "text-inherit", "border-transparent"],
            },

            // Shaded (uses shaded-elevation + tinted bg/text)
            {
                color: "primary",
                variant: "shaded",
                className: [
                    "bg-primary/10",
                    "text-primary",
                    "border-transparent",
                ],
            },
            {
                color: "secondary",
                variant: "shaded",
                className: [
                    "bg-secondary/10",
                    "text-secondary",
                    "border-transparent",
                ],
            },
            {
                color: "success",
                variant: "shaded",
                className: [
                    "bg-success/10",
                    "text-success",
                    "border-transparent",
                ],
            },
            {
                color: "danger",
                variant: "shaded",
                className: [
                    "bg-danger/10",
                    "text-danger",
                    "border-transparent",
                ],
            },
            {
                color: "warning",
                variant: "shaded",
                className: [
                    "bg-warning/10",
                    "text-warning",
                    "border-transparent",
                ],
            },
            {
                color: "inherit",
                variant: "shaded",
                className: [
                    "bg-transparent",
                    "text-inherit",
                    "border-transparent",
                ],
            },

            // Outlined
            {
                color: "primary",
                variant: "outlined",
                className: ["border-primary", "text-primary", "bg-transparent"],
            },
            {
                color: "secondary",
                variant: "outlined",
                className: [
                    "border-secondary",
                    "text-secondary",
                    "bg-transparent",
                ],
            },
            {
                color: "success",
                variant: "outlined",
                className: ["border-success", "text-success", "bg-transparent"],
            },
            {
                color: "danger",
                variant: "outlined",
                className: ["border-danger", "text-danger", "bg-transparent"],
            },
            {
                color: "warning",
                variant: "outlined",
                className: ["border-warning", "text-warning", "bg-transparent"],
            },
            {
                color: "inherit",
                variant: "outlined",
                className: ["border-inherit", "text-inherit", "bg-transparent"],
            },
        ],
        defaultVariants: {
            color: "primary",
            variant: "default",
            size: "normal",
        },
    }
);

// Avoid HTML 'color' attribute clash
type SpanProps = Omit<ComponentPropsWithRef<"span">, "color">;

export interface BadgeProps
    extends SpanProps, VariantProps<typeof badgeVariants> {
    /**
     * Optional icon to render inside the badge.
     */
    icon?: ReactNode;

    /**
     * Position of the icon relative to the label.
     * Defaults to "left".
     */
    iconPosition?: "left" | "right";

    /**
     * Badge content.
     */
    children: ReactNode;
}

const Badge = forwardRef(
    (props: BadgeProps, ref: ForwardedRef<HTMLSpanElement>) => {
        const {
            icon,
            iconPosition = "left",
            color,
            variant,
            size,
            className,
            children,
            ...rest
        } = props;

        const hasLeftIcon = icon && iconPosition === "left";
        const hasRightIcon = icon && iconPosition === "right";

        return (
            <span
                {...rest}
                ref={ref}
                className={twMerge(
                    badgeVariants({ color, variant, size }),
                    className
                )}
            >
                {hasLeftIcon && (
                    <span className="mr-1 inline-flex items-center">
                        {icon}
                    </span>
                )}

                <span className="inline-block">{children}</span>

                {hasRightIcon && (
                    <span className="ml-1 inline-flex items-center">
                        {icon}
                    </span>
                )}
            </span>
        );
    }
);

Badge.displayName = "Badge";

export default Badge;
