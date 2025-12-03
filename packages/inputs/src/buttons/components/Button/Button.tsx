import { cva, VariantProps } from 'class-variance-authority';
import { ForwardedRef, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import BaseButton, { BaseButtonProps } from '../BaseButton/BaseButton';

const buttonVariants = cva([], {
    variants: {
        size: {
            xs: ['hf-button-xs'],
            sm: ['hf-button-sm'],
            base: ['hf-button-base'],
            lg: ['hf-button-lg'],
            xl: ['hf-button-xl'],
        },
    },
    defaultVariants: {
        size: 'base',
    },
});

interface ButtonProps extends BaseButtonProps, VariantProps<typeof buttonVariants> {}

const Button = forwardRef((props: ButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const { children, size, className, ...rest } = props;

    return (
        <BaseButton ref={ref} {...rest} className={twMerge(buttonVariants({ size, className }))}>
            {children}
        </BaseButton>
    );
});

export default Button;
