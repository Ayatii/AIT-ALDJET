import {
    Coordinates,
    CalculationMethod,
    PrayerTimes,
    SunnahTimes,
    Prayer
} from 'adhan';

export interface PrayerTimeInfo {
    name: string;
    time: string;
    id: any; // Using any to avoid enum/type mismatch issues in this specific context
}

export const ALGIERS_COORDS = new Coordinates(36.7027, 3.0233);

export function getPrayerTimesForDate(date: Date = new Date()): PrayerTimeInfo[] {
    const params = CalculationMethod.MuslimWorldLeague();
    params.fajrAngle = 18;
    params.ishaAngle = 18; // Algerian standard is 18/18
    const prayerTimes = new PrayerTimes(ALGIERS_COORDS, date, params);

    const formatTime = (time: Date) => {
        return time.toLocaleTimeString('ar-DZ', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    };

    return [
        { id: Prayer.Fajr, name: 'الفجر', time: formatTime(prayerTimes.fajr) },
        { id: Prayer.Sunrise, name: 'الشروق', time: formatTime(prayerTimes.sunrise) },
        { id: Prayer.Dhuhr, name: 'الظهر', time: formatTime(prayerTimes.dhuhr) },
        { id: Prayer.Asr, name: 'العصر', time: formatTime(prayerTimes.asr) },
        { id: Prayer.Maghrib, name: 'المغرب', time: formatTime(prayerTimes.maghrib) },
        { id: Prayer.Isha, name: 'العشاء', time: formatTime(prayerTimes.isha) },
    ];
}

export function getNextPrayer(date: Date = new Date()): { name: string; time: string; remaining: string } | null {
    const params = CalculationMethod.MuslimWorldLeague();
    params.fajrAngle = 18;
    params.ishaAngle = 18;
    let prayerTimes = new PrayerTimes(ALGIERS_COORDS, date, params);
    let next = prayerTimes.nextPrayer();

    // If no more prayers for today, look for the first prayer of the next day
    if (next === Prayer.None) {
        const nextDay = new Date(date);
        nextDay.setDate(date.getDate() + 1);
        nextDay.setHours(0, 0, 0, 0);
        prayerTimes = new PrayerTimes(ALGIERS_COORDS, nextDay, params);
        next = Prayer.Fajr;
    }

    const nextTime = prayerTimes.timeForPrayer(next);
    if (!nextTime) return null;

    const names: Record<string, string> = {
        [Prayer.Fajr]: 'الفجر',
        [Prayer.Sunrise]: 'الشروق',
        [Prayer.Dhuhr]: 'الظهر',
        [Prayer.Asr]: 'العصر',
        [Prayer.Maghrib]: 'المغرب',
        [Prayer.Isha]: 'العشاء',
    };

    const diff = nextTime.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return {
        name: names[next] || next,
        time: nextTime.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit', hour12: false }),
        remaining: hours > 0 ? `${hours} س و ${minutes} د` : `${minutes} د`
    };
}
