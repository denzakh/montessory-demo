export type TimeValue = {
    hours: number;
    minutes: number;
};

const MINUTES_PER_DAY = 24 * 60;

const clamp = (value: number, min: number, max: number) => {
    return Math.min(Math.max(value, min), max);
};

export const timeToMinutes = ({ hours, minutes }: TimeValue) => {
    return hours * 60 + minutes;
};

export const minutesToTime = (totalMinutes: number): TimeValue => {
    const normalizedMinutes =
        ((totalMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;

    return {
        hours: Math.floor(normalizedMinutes / 60),
        minutes: normalizedMinutes % 60,
    };
};

export const getScaleMinuteBounds = (
    scaleStartTime: TimeValue,
    scaleEndTime: TimeValue,
) => {
    const min = timeToMinutes(scaleStartTime);
    let max = timeToMinutes(scaleEndTime);

    if (max <= min) {
        max += MINUTES_PER_DAY;
    }

    return {
        min,
        max,
    };
};

export const timeToScaleMinutes = (
    time: TimeValue,
    scaleStartTime: TimeValue,
    scaleEndTime: TimeValue,
) => {
    const { min, max } = getScaleMinuteBounds(scaleStartTime, scaleEndTime);
    let currentMinutes = timeToMinutes(time);

    if (max > MINUTES_PER_DAY && currentMinutes < min) {
        currentMinutes += MINUTES_PER_DAY;
    }

    return clamp(currentMinutes, min, max);
};

export const formatTime = ({ hours, minutes }: TimeValue) => {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export const parseTime = (value: string): TimeValue => {
    const [hours = 0, minutes = 0] = value.split(':').map(Number);

    return {
        hours,
        minutes,
    };
};

export const timeToDeg = (
    time: TimeValue,
    scaleStartTime: TimeValue,
    scaleEndTime: TimeValue,
    scaleStartDeg: number,
    scaleEndDeg: number,
) => {
    const { min: startMinutes, max: endMinutes } = getScaleMinuteBounds(
        scaleStartTime,
        scaleEndTime,
    );
    const currentMinutes = timeToScaleMinutes(
        time,
        scaleStartTime,
        scaleEndTime,
    );

    const progress = clamp(
        (currentMinutes - startMinutes) / (endMinutes - startMinutes),
        0,
        1,
    );

    return scaleStartDeg + progress * (scaleEndDeg - scaleStartDeg);
};
