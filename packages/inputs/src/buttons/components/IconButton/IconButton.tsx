import { cva, VariantProps } from 'class-variance-authority';
import { ForwardedRef, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import BaseButton, { BaseButtonProps } from '../BaseButton/BaseButton';

const iconButtonVariants = cva([], {
    variants: {
        size: {
            xs: ['hf-icon-button-xs'],
            sm: ['hf-icon-button-sm'],
            base: ['hf-icon-button-base'],
            lg: ['hf-icon-button-lg'],
            xl: ['hf-icon-button-xl'],
        },
    },
    defaultVariants: {
        size: 'base',
    },
});

export interface IconButtonProps extends BaseButtonProps, VariantProps<typeof iconButtonVariants> {}

const IconButton = forwardRef((props: IconButtonProps, ref: ForwardedRef<HTMLButtonElement>) => {
    const { children, size, className, ...rest } = props;

    return (
        <BaseButton ref={ref} {...rest} className={twMerge(iconButtonVariants({ size, className }))}>
            {children}
        </BaseButton>
    );
});

export default IconButton;
