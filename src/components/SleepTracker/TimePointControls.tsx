import {
    formatTime,
    getScaleMinuteBounds,
    minutesToTime,
    timeToDeg,
    timeToScaleMinutes,
    type TimeValue,
} from './timeScale';

type TimePointControlsProps = {
    value: TimeValue[];
    scaleStartTime: TimeValue;
    scaleEndTime: TimeValue;
    scaleStartDeg: number;
    scaleEndDeg: number;
    onChange: (value: TimeValue[]) => void;
};

type TimePointControlProps = {
    index: number;
    value: TimeValue;
    scaleStartTime: TimeValue;
    scaleEndTime: TimeValue;
    scaleStartDeg: number;
    scaleEndDeg: number;
    onChange: (value: TimeValue) => void;
    onRemove: () => void;
};

const TimePointControl = ({
    index,
    value,
    scaleStartTime,
    scaleEndTime,
    scaleStartDeg,
    scaleEndDeg,
    onChange,
    onRemove,
}: TimePointControlProps) => {
    const { min, max } = getScaleMinuteBounds(scaleStartTime, scaleEndTime);
    const timeMinutes = timeToScaleMinutes(
        value,
        scaleStartTime,
        scaleEndTime,
    );
    const angleDeg = timeToDeg(
        value,
        scaleStartTime,
        scaleEndTime,
        scaleStartDeg,
        scaleEndDeg,
    );

    return (
        <div className='grid gap-2'>
            <div className='flex items-center justify-between gap-4 text-sm text-slate-700'>
                <span>timepoint {index + 1}</span>
                <div className='flex items-center gap-3'>
                    <span className='font-mono text-slate-950'>
                        {formatTime(value)} / {angleDeg.toFixed(1)}deg
                    </span>
                    <button
                        className='rounded border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-red-200 hover:text-red-600'
                        type='button'
                        onClick={onRemove}
                    >
                        remove
                    </button>
                </div>
            </div>
            <input
                className='w-full accent-sky-500'
                type='range'
                min={min}
                max={max}
                step={5}
                value={timeMinutes}
                onChange={(event) =>
                    onChange(minutesToTime(Number(event.target.value)))
                }
            />
        </div>
    );
};

export const TimePointControls = ({
    value,
    scaleStartTime,
    scaleEndTime,
    scaleStartDeg,
    scaleEndDeg,
    onChange,
}: TimePointControlsProps) => {
    const { min, max } = getScaleMinuteBounds(scaleStartTime, scaleEndTime);

    const handleAdd = () => {
        const lastTimePoint = value.at(-1);
        const nextMinutes = lastTimePoint
            ? Math.min(
                  timeToScaleMinutes(
                      lastTimePoint,
                      scaleStartTime,
                      scaleEndTime,
                  ) + 60,
                  max,
              )
            : min + (max - min) / 2;

        onChange([...value, minutesToTime(Math.round(nextMinutes))]);
    };

    const handleChange = (index: number, nextValue: TimeValue) => {
        onChange(
            value.map((timePoint, timePointIndex) =>
                timePointIndex === index ? nextValue : timePoint,
            ),
        );
    };

    const handleRemove = (index: number) => {
        onChange(value.filter((_, timePointIndex) => timePointIndex !== index));
    };

    return (
        <div className='grid gap-3 border-t border-slate-200 pt-4'>
            <div className='flex items-center justify-between gap-4'>
                <span className='text-sm font-medium text-slate-950'>
                    timepoints
                </span>
                <button
                    className='rounded border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition hover:border-sky-300 hover:text-sky-700'
                    type='button'
                    onClick={handleAdd}
                >
                    add
                </button>
            </div>
            {value.map((timePoint, index) => (
                <TimePointControl
                    key={`${timePoint.hours}-${timePoint.minutes}-${index}`}
                    index={index}
                    value={timePoint}
                    scaleStartTime={scaleStartTime}
                    scaleEndTime={scaleEndTime}
                    scaleStartDeg={scaleStartDeg}
                    scaleEndDeg={scaleEndDeg}
                    onChange={(nextValue) => handleChange(index, nextValue)}
                    onRemove={() => handleRemove(index)}
                />
            ))}
        </div>
    );
};
