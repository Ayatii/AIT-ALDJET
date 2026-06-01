import * as SecureStore from 'expo-secure-store';
import { supabase } from './supabase';

export interface SchoolInfo {
    school_name?: string;
    school_address?: string;
    school_phone?: string;
    school_logo?: string;
}

let currentInfo: SchoolInfo | null = null;
const listeners = new Set<(info: SchoolInfo | null) => void>();

export const getSchoolInfo = () => currentInfo;

export const subscribeSchoolInfo = (callback: (info: SchoolInfo | null) => void) => {
    listeners.add(callback);
    callback(currentInfo);
    return () => listeners.delete(callback);
};

const notify = () => {
    listeners.forEach(l => l(currentInfo));
};

export const loadSchoolInfo = async () => {
    // 1. Try Cache first
    try {
        const cached = await SecureStore.getItemAsync('school_settings_cache');
        if (cached) {
            currentInfo = JSON.parse(cached);
            notify();
        }
    } catch (e) {
        console.warn('Failed to load school cache', e);
    }

    // 2. Fetch from Supabase
    try {
        const { data, error } = await supabase
            .from('school_settings')
            .select('school_name, school_address, school_phone, school_logo')
            .limit(1)
            .maybeSingle();

        if (data && !error) {
            // Add cache buster to logo URL if it exists
            if (data.school_logo && data.school_logo.startsWith('http')) {
                const separator = data.school_logo.includes('?') ? '&' : '?';
                data.school_logo = `${data.school_logo}${separator}t=${Date.now()}`;
            }
            currentInfo = data;
            notify();

            // 3. Cache it (check size to avoid SecureStore limits ~2KB)
            const stringified = JSON.stringify(data);
            if (stringified.length < 2000) {
                await SecureStore.setItemAsync('school_settings_cache', stringified);
            } else {
                // If too large (e.g. big base64 logo), maybe clear cache to be safe
                // or just don't cache the logo part.
                const safeData = { ...data };
                if (safeData.school_logo && safeData.school_logo.length > 1000) {
                    delete safeData.school_logo;
                }
                await SecureStore.setItemAsync('school_settings_cache', JSON.stringify(safeData));
            }
        }
    } catch (e) {
        console.error('Failed to fetch school info', e);
    }
};
