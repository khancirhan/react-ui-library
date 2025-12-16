"use client";

import {
    cloneElement,
    forwardRef,
    isValidElement,
    ReactElement,
    ReactNode,
    useId,
    useMemo,
    useState,
} from "react";
import {
    FloatingPortal,
    arrow as floatingArrow,
    offset,
    shift,
    flip,
    useFloating,
    useHover,
    useFocus,
    useDismiss,
    useRole,
    useInteractions,
    safePolygon,
    Placement,
    autoUpdate,
} from "@floating-ui/react";
import { twMerge } from "tailwind-merge";

export interface TooltipProps {
    content: ReactNode;
    children: ReactElement; // must be a single element so we can attach refs/props
    placement?: Placement;
    openDelay?: number;
    closeDelay?: number;
    disabled?: boolean;

    /** Styling */
    className?: string;
    contentClassName?: string;
    arrowClassName?: string;

    /** Behavior */
    interactive?: boolean; // if true, allow hovering tooltip without closing immediately
}

const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>((props, ref) => {
    const {
        content,
        children,
        placement = "top",
        openDelay = 150,
        closeDelay = 80,
        disabled = false,
        className,
        contentClassName,
        arrowClassName,
        interactive = false,
    } = props;

    const [open, setOpen] = useState(false);
    const arrowId = useId();

    const arrowRef = useMemo(
        () => ({ current: null as HTMLDivElement | null }),
        []
    );

    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open,
        onOpenChange: setOpen,
        placement,
        middleware: [
            offset(8),
            flip(),
            shift({ padding: 8 }),
            floatingArrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    const hover = useHover(context, {
        enabled: !disabled,
        delay: { open: openDelay, close: closeDelay },
        handleClose: interactive ? safePolygon({ buffer: 1 }) : undefined,
    });

    const focus = useFocus(context, { enabled: !disabled });
    const dismiss = useDismiss(context);
    const role = useRole(context, { role: "tooltip" });

    const { getReferenceProps, getFloatingProps } = useInteractions([
        hover,
        focus,
        dismiss,
        role,
    ]);

    if (!isValidElement(children)) return null;

    const reference = cloneElement(children, {
        ref: refs.setReference,
        ...getReferenceProps({
            ...children.props,
            "aria-describedby": open ? arrowId : undefined,
        }),
    });

    const { x: arrowX, y: arrowY } = middlewareData.arrow ?? {};
    const side = context.placement.split("-")[0] as
        | "top"
        | "bottom"
        | "left"
        | "right";

    const arrowStaticSide: Record<typeof side, string> = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left",
    } as any;

    return (
        <span ref={ref} className={twMerge("inline-flex", className)}>
            {reference}

            {open && !disabled && content != null && (
                <FloatingPortal>
                    <div
                        ref={refs.setFloating}
                        style={floatingStyles}
                        {...getFloatingProps({
                            id: arrowId,
                            className: twMerge(
                                "z-50 rounded-md px-3 py-2 text-xs leading-snug",
                                "bg-neutral-900 text-white shadow-lg ring-1 ring-black/10",
                                contentClassName
                            ),
                        })}
                    >
                        {content}

                        {/* Arrow */}
                        <div
                            ref={(node) => {
                                // @floating-ui expects a ref object; we keep one stable
                                (arrowRef as any).current = node;
                            }}
                            className={twMerge(
                                "absolute h-2 w-2 rotate-45 bg-neutral-900",
                                "ring-1 ring-black/10",
                                arrowClassName
                            )}
                            style={{
                                left: arrowX ?? "",
                                top: arrowY ?? "",
                                [arrowStaticSide[side]]: "-4px",
                            }}
                        />
                    </div>
                </FloatingPortal>
            )}
        </span>
    );
});

Tooltip.displayName = "Tooltip";

export default Tooltip;
