import { VariantProps, cva } from 'class-variance-authority';
import { ForwardedRef, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import BaseButton, { BaseButtonProps } from '../BaseButton/BaseButton';

const floatingButtonVariants = cva(['rounded-full'], {
    variants: {
        size: {
            xs: ['hf-floating-button-xs'],
            sm: ['hf-floating-button-sm'],
            base: ['hf-floating-button-base'],
            lg: ['hf-floating-button-lg'],
            xl: ['hf-floating-button-xl'],
        },
    },
    defaultVariants: {
        size: 'xl',
    },
});

export interface FloatingButtonProps extends BaseButtonProps, VariantProps<typeof floatingButtonVariants> {}

const FloatingButton = forwardRef((props: FloatingButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const { children, size, className, ...rest } = props;

    return (
        <BaseButton ref={ref} {...rest} className={twMerge(floatingButtonVariants({ size, className }))}>
            {children}
        </BaseButton>
    );
});

export default FloatingButton;
