'use client';

import { ComponentPropsWithRef, DetailedHTMLProps, ForwardedRef, ImgHTMLAttributes, forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { AvatarOptions } from '../../helpers/avatar.types';
import Avatar from '../Avatar/Avatar';

export interface AvatarGroupProps extends ComponentPropsWithRef<'div'>, Pick<AvatarOptions, 'initialsOnly'> {
    avatars: Omit<AvatarOptions, 'initialsOnly'>[];
    max?: number;
    imgProps?: DetailedHTMLProps<ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>;
}

const AvatarGroup = forwardRef((props: AvatarGroupProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { avatars, max = 4, initialsOnly, className, imgProps, ...rest } = props;

    return (
        <div {...rest} ref={ref} className={twMerge('flex items-center', className)}>
            {avatars.slice(0, max).map((row, i) => (
                <Avatar
                    key={i}
                    {...row}
                    initialsOnly={initialsOnly}
                    className="hf-avatar-group -ml-2 first:ml-0"
                    imgProps={imgProps}
                />
            ))}

            {avatars.length > max && (
                <Avatar
                    alt={`+${avatars.length - max}`}
                    bgColor="#EEEFF2"
                    textColor="#758095"
                    className="hf-avatar-group -ml-2"
                    initialsOnly={false}
                />
            )}
        </div>
    );
});

export default AvatarGroup;
