import { useState } from 'react';
import { SleepTrackerDisc } from './SleepTrackerDisc';
import './SleepTracker.css';

const scaleStartTime = 7;
const scaleEndTime = 21;
const scaleStartDeg = 27;
const scaleEndDeg = 332;

type ControlSliderProps = {
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    onChange: (value: number) => void;
};

const ControlSlider = ({
    label,
    value,
    min,
    max,
    step = 1,
    unit = '',
    onChange,
}: ControlSliderProps) => {
    return (
        <label className='flex flex-col gap-2 text-left text-sm text-slate-700'>
            <span className='flex items-center justify-between gap-4'>
                <span>{label}</span>
                <span className='font-mono text-slate-950'>
                    {value}
                    {unit}
                </span>
            </span>
            <input
                className='w-full accent-sky-500'
                type='range'
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
            />
        </label>
    );
};

export const SleepTracker = () => {
    const [scaleWidth, setScaleWidth] = useState(40);
    const [cutboxStartHeight, setCutboxStartHeight] = useState(10);
    const [rotate, setRotate] = useState(150);

    return (
        <div className='flex flex-col gap-6'>
            <SleepTrackerDisc
                scaleWidth={scaleWidth}
                cutboxStartHeight={`${cutboxStartHeight}%`}
                bgColor={'#ffffff'}
                rotate={rotate}
                scaleStartTime={scaleStartTime}
                scaleEndTime={scaleEndTime}
            />
            <div className='grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
                <ControlSlider
                    label='scaleWidth'
                    value={scaleWidth}
                    min={8}
                    max={100}
                    onChange={setScaleWidth}
                />
                <ControlSlider
                    label='cutboxStartHeight'
                    value={cutboxStartHeight}
                    min={0}
                    max={50}
                    unit='%'
                    onChange={setCutboxStartHeight}
                />
                <ControlSlider
                    label='rotate'
                    value={rotate}
                    min={0}
                    max={360}
                    unit='deg'
                    onChange={setRotate}
                />
            </div>
        </div>
    );
};
