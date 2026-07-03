import { useState } from 'react';
import { SleepTrackerDisc } from './SleepTrackerDisc';
import { TimePointControls } from './TimePointControls';
import {
    formatTime,
    getScaleMinuteBounds,
    minutesToTime,
    timeToDeg,
    timeToScaleMinutes,
    type TimeValue,
} from './timeScale';
import './SleepTracker.css';

const scaleStartTime: TimeValue = { hours: 7, minutes: 0 };
const scaleEndTime: TimeValue = { hours: 21, minutes: 0 };
const scaleStartDeg = 27;
const scaleEndDeg = 332;

const initialTimePointList: TimeValue[] = [
    { hours: 12, minutes: 12 },
    { hours: 18, minutes: 10 },
];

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

type ControlTimeProps = {
    label: string;
    value: TimeValue;
    scaleStartTime: TimeValue;
    scaleEndTime: TimeValue;
    scaleStartDeg: number;
    scaleEndDeg: number;
    onChange: (value: TimeValue) => void;
};

const ControlTime = ({
    label,
    value,
    scaleStartTime,
    scaleEndTime,
    scaleStartDeg,
    scaleEndDeg,
    onChange,
}: ControlTimeProps) => {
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
        <label className='flex flex-col gap-2 text-left text-sm text-slate-700'>
            <span className='flex items-center justify-between gap-4'>
                <span>{label}</span>
                <span className='font-mono text-slate-950'>
                    {formatTime(value)} / {angleDeg.toFixed(1)}deg
                </span>
            </span>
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
        </label>
    );
};

export const SleepTracker = () => {
    const [scaleWidth, setScaleWidth] = useState(40);
    const [cutboxStartHeight, setCutboxStartHeight] = useState(10);
    const [selectedTime, setSelectedTime] = useState<TimeValue>({
        hours: 12,
        minutes: 0,
    });
    const [timePointList, setTimePointList] =
        useState<TimeValue[]>(initialTimePointList);
    const rotate = timeToDeg(
        selectedTime,
        scaleStartTime,
        scaleEndTime,
        scaleStartDeg,
        scaleEndDeg,
    );
    const timePointDegList = timePointList.map((timePoint) =>
        timeToDeg(
            timePoint,
            scaleStartTime,
            scaleEndTime,
            scaleStartDeg,
            scaleEndDeg,
        ),
    );

    return (
        <div className='flex flex-col gap-6'>
            <SleepTrackerDisc
                scaleWidth={scaleWidth}
                cutboxStartHeight={`${cutboxStartHeight}%`}
                bgColor={'#ffffff'}
                rotate={rotate}
                scaleStartTime={scaleStartTime}
                scaleEndTime={scaleEndTime}
                timePointDegList={timePointDegList}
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
                <ControlTime
                    label='time'
                    value={selectedTime}
                    scaleStartTime={scaleStartTime}
                    scaleEndTime={scaleEndTime}
                    scaleStartDeg={scaleStartDeg}
                    scaleEndDeg={scaleEndDeg}
                    onChange={setSelectedTime}
                />
                <TimePointControls
                    value={timePointList}
                    scaleStartTime={scaleStartTime}
                    scaleEndTime={scaleEndTime}
                    scaleStartDeg={scaleStartDeg}
                    scaleEndDeg={scaleEndDeg}
                    onChange={setTimePointList}
                />
            </div>
        </div>
    );
};
