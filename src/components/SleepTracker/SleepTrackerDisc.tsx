import { useLayoutEffect, useRef, useState, type FC } from 'react';
import { DnBox } from './DnBox';
import { formatTime, timeToDeg, type TimeValue } from './timeScale';
import { TimePoint } from './TimePoint';

type SleepTrackerDiscProps = {
    scaleWidth?: number;
    cutboxStartHeight?: string;
    bgColor?: string;
    rotate?: number;
    scaleStartTime?: TimeValue;
    scaleEndTime?: TimeValue;
    timePointDegList?: number[];
};

export const SleepTrackerDisc: FC<SleepTrackerDiscProps> = ({
    scaleWidth = 40,
    cutboxStartHeight = '10%',
    bgColor = '#ffffff',
    rotate = 150,
    scaleStartTime = { hours: 6, minutes: 0 },
    scaleEndTime = { hours: 22, minutes: 0 },
    timePointDegList = [],
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState<number>(0);
    const cutboxRef = useRef<HTMLDivElement>(null);
    const [cutboxHeight, setCutboxHeight] = useState<number>(0);
    const dnBoxSize = scaleWidth + scaleWidth * 0.5;

    useLayoutEffect(() => {
        if (containerRef.current) {
            // getBoundingClientRect возвращает дробное значение (точное)
            const { width: renderedWidth } =
                containerRef.current.getBoundingClientRect();

            // Альтернатива, если нужна округленная ширина без учета border:
            // const renderedWidth = containerRef.current.clientWidth;

            setContainerWidth(renderedWidth);
        }
        if (cutboxRef.current) {
            const { height: renderedHeight } =
                cutboxRef.current.getBoundingClientRect();
            setCutboxHeight(renderedHeight);
        }
    }, [scaleWidth, cutboxStartHeight]);

    const radius = containerWidth / 2 - scaleWidth / 2; // Средний радиус линии

    // 1. Находим вертикальное смещение зеленой линии относительно центра окружности
    const centerY = containerWidth / 2 - cutboxHeight;

    // 2. Вычисляем половину ширины линии по теореме Пифагора.
    // Добавляем Math.max(0, ...), чтобы избежать NaN, если cutboxHeight выйдет за пределы радиуса.
    const halfWidth = Math.sqrt(Math.max(0, radius ** 2 - centerY ** 2));

    // 3. Итоговое точное расстояние между центрами кружков
    const ndLineWidth = 2 * halfWidth;

    return (
        <div
            className='relative w-full aspect-square flex items-center justify-center'
            style={{
                padding: `${scaleWidth}px`,
            }}
            ref={containerRef}
        >
            <div
                className='absolute top-0 left-0 w-full h-full rounded-full bg-slate-300 z-0 rotate-180'
                style={{
                    backgroundImage: `conic-gradient(#55a5e2 ${rotate}deg, transparent ${rotate}deg)`,
                }}
            ></div>
            <div
                className='absolute top-[50%] left-0 z-3 w-[50%]'
                style={{
                    transform: `rotate(-90deg)`,
                    transformOrigin: 'right center',
                }}
            >
                {timePointDegList.map((timePointDeg, index) => {
                    return (
                        <TimePoint
                            rotate={timePointDeg}
                            scaleWidth={scaleWidth}
                            key={index}
                        />
                    );
                })}
            </div>
            <div
                className='absolute bottom-0 left-0 w-full z-1'
                ref={cutboxRef}
                style={{
                    height: cutboxStartHeight,
                }}
            >
                <div className='absolute flex items-start justify-center top-0 w-full h-full'>
                    <div
                        className='relative w-full h-full'
                        style={{
                            width: `${ndLineWidth}px`,
                            backgroundColor: bgColor,
                        }}
                    >
                        <DnBox
                            type='l'
                            dnBoxSize={dnBoxSize}
                            timeLabel={formatTime(scaleStartTime)}
                            isActive
                        >
                            <img src='/img/sun.svg' alt='' />
                        </DnBox>
                        <DnBox
                            type='r'
                            dnBoxSize={dnBoxSize}
                            timeLabel={formatTime(scaleEndTime)}
                        >
                            <img src='/img/moon.svg' alt='' />
                        </DnBox>
                        <div
                            className='absolute left-0 right-0'
                            style={{
                                height: `${dnBoxSize}px`,
                                top: `-${dnBoxSize / 2}px`,
                                backgroundColor: bgColor,
                            }}
                        ></div>
                    </div>
                </div>
            </div>
            <div
                className='relative w-full aspect-square
                rounded-full bg-white rounded-full
                flex items-center justify-center p-10'
                style={{
                    backgroundColor: bgColor,
                }}
            >
                containerWidth: {containerWidth}px, <br />
                cutboxHeight: {cutboxHeight}px,
            </div>
        </div>
    );
};
