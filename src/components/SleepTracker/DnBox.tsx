import type { FC, ReactNode } from 'react';

type DnBoxprops = {
    children?: ReactNode;
    type?: 'l' | 'r';
    dnBoxSize?: number;
    isActive?: boolean;
    timeLabel?: string;
};

export const DnBox: FC<DnBoxprops> = ({
    children,
    type = 'l',
    dnBoxSize = 60,
    isActive = false,
    timeLabel,
}) => {
    return (
        <div
            className='absolute rounded-full aspect-square flex
            items-center justify-center bg-white z-2 border-2 border-[#3A608F]'
            style={{
                width: `${dnBoxSize}px`,
                height: `${dnBoxSize}px`,
                left: type === 'l' ? `-${dnBoxSize / 2}px` : 'auto',
                right: type === 'r' ? `-${dnBoxSize / 2}px` : 'auto',
                top: `-${dnBoxSize / 2}px`,
                borderColor: isActive ? '#3A608F' : '#67548e',
                borderStyle: isActive ? 'solid' : 'dashed',
            }}
        >
            {children}
            <div className='absolute bottom-[-25px] left-0 w-full text-center'>
                {timeLabel !== undefined && (
                    <span className='text-xs font-bold opacity-70'>
                        {timeLabel}
                    </span>
                )}
            </div>
        </div>
    );
};
