import type { ReactNode } from 'react';

type DnBoxprops = {
    children?: ReactNode;
    type?: 'l' | 'r';
    dnBoxSize?: number;
};

export const DnBox: FC<DnBoxprops> = ({
    children,
    type = 'l',
    dnBoxSize = 60,
}) => {
    return (
        <div
            className='absolute rounded-full aspect-square flex items-center justify-center bg-slate-300 z-2 opacity-50'
            style={{
                width: `${dnBoxSize}px`,
                height: `${dnBoxSize}px`,
                left: type === 'l' ? `-${dnBoxSize / 2}px` : 'auto',
                right: type === 'r' ? `-${dnBoxSize / 2}px` : 'auto',
                top: `-${dnBoxSize / 2}px`,
            }}
        >
            <div className='w-[1px] h-[1px] bg-red-700'></div>
            {children}
        </div>
    );
};
