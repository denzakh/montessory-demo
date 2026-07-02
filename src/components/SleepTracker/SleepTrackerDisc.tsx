import { useLayoutEffect, useRef, useState, type FC } from 'react';

const cutboxStartHeight = '10%';
const scaleWidth = 40;
const dnBoxSize = scaleWidth + scaleWidth * 0.5;

const bgColor = '#e255ca';

type DnBoxprops = {
    children?: any;
    type?: 'l' | 'r';
};

// const R_mid = SVG_RADIUS_CORE; // Радиус средней линии из SVG

// const L_centers = 2 * Math.sqrt(H * (2 * R_mid - H));
// const W_yellow = L_centers + D;

const DnBox: FC<DnBoxprops> = ({ children, type = 'l' }) => {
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

export default function SleepTrackerDisc() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState<number>(0);
    const cutboxRef = useRef<HTMLDivElement>(null);
    const [cutboxHeight, setCutboxHeight] = useState<number>(0);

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
    }, []);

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
                    backgroundImage:
                        'conic-gradient(#55a5e2 150deg, transparent 150deg)',
                }}
            ></div>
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
                        <DnBox type='l'></DnBox>
                        <DnBox type='r'></DnBox>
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
                className='relative w-full aspect-square rounded-full bg-white rounded-full flex items-center justify-center p-10'
                style={{
                    backgroundColor: bgColor,
                }}
            >
                containerWidth: {containerWidth}, <br />
                radius: {radius}, <br />
                cutboxHeight: {cutboxHeight}, <br />
                ndLineWidth: {ndLineWidth},
            </div>
        </div>
    );
}
