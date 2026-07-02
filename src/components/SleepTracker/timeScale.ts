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
    const startMinutes = timeToMinutes(scaleStartTime);
    let endMinutes = timeToMinutes(scaleEndTime);
    let currentMinutes = timeToMinutes(time);

    if (endMinutes <= startMinutes) {
        endMinutes += MINUTES_PER_DAY;

        if (currentMinutes < startMinutes) {
            currentMinutes += MINUTES_PER_DAY;
        }
    }

    const progress = clamp(
        (currentMinutes - startMinutes) / (endMinutes - startMinutes),
        0,
        1,
    );

    return scaleStartDeg + progress * (scaleEndDeg - scaleStartDeg);
};
