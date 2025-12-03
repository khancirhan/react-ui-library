'use client';

import {
    ComponentPropsWithRef,
    DetailedHTMLProps,
    ForwardedRef,
    ImgHTMLAttributes,
    forwardRef,
    useCallback,
    useMemo,
    useState,
} from 'react';

import { twMerge } from 'tailwind-merge';
import { AvatarOptions } from '../../helpers/avatar.types';
import { getInitials } from '../../helpers/avatar.utils';

export interface AvatarProps extends ComponentPropsWithRef<'div'>, AvatarOptions {
    imgProps?: DetailedHTMLProps<ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>;
}

const Avatar = forwardRef((props: AvatarProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { src, alt, bgColor, textColor, initialsOnly = true, className, style, imgProps = {}, ...rest } = props;

    const { className: imgClassName, onError, ...restProps } = imgProps;

    const [isError, setIsError] = useState<boolean>(false);

    const showImage = useMemo(() => src && !isError, [isError, src]);

    const renderAlt = useCallback(() => {
        if (initialsOnly) return getInitials(alt!);

        return alt;
    }, [alt, initialsOnly]);

    return (
        <div
            {...rest}
            ref={ref}
            className={twMerge(
                'hf-avatar',
                'relative flex items-center justify-center shrink-0 select-none rounded-full overflow-hidden text-center size-[2.25em]',
                className
            )}
            style={{
                backgroundColor: bgColor,
                color: textColor,
                ...style,
            }}
        >
            {showImage ? (
                <img
                    {...restProps}
                    className={twMerge(
                        'w-full h-full object-cover object-center rounded-full text-transparent',
                        imgClassName
                    )}
                    src={src}
                    alt={alt}
                    onError={(e) => {
                        setIsError(true);

                        onError?.(e);
                    }}
                />
            ) : (
                renderAlt()
            )}
        </div>
    );
});

export default Avatar;
