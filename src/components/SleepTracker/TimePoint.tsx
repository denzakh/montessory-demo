import type { FC } from 'react';

type TimePointProps = {
    rotate?: number;
    scaleWidth?: number;
};

export const TimePoint: FC<TimePointProps> = ({
    rotate = 0,
    scaleWidth = 40,
}) => {
    return (
        <div
            className='absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-10 z-3'
            style={{
                height: scaleWidth * 2.6,
            }}
        >
            <div
                className='w-full h-full'
                style={{
                    transform: `rotate(${rotate}deg)`,
                    transformOrigin: 'right center',
                }}
            >
                <div
                    className='h-full relative'
                    style={{
                        width: scaleWidth + scaleWidth * 0.5,
                        transform: `translateX(-${scaleWidth * 0.22}px)`,
                    }}
                >
                    <img
                        src='/img/point.svg'
                        alt=''
                        className='w-full h-full absolute top-0 left-0'
                    />
                    <div
                        className='w-full h-full absolute top-0 left-0 z-5'
                        style={{ padding: `${scaleWidth * 0.4}px` }}
                    >
                        <img
                            src='/img/cloud-sun-active.svg'
                            alt=''
                            className='w-full h-full'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
