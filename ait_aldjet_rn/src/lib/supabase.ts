import { createClient } from '@supabase/supabase-js'
import * as SecureStore from 'expo-secure-store'

const SUPABASE_URL = 'https://dtfuzqmvntnzgaorrbqq.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZnV6cW12bnRuemdhb3JyYnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MDE2NzcsImV4cCI6MjA4Nzk3NzY3N30.YiVjZCY8a5psqskUge_EIAUr6K7GY-4_4kTGzcYa6cM'

// Expo SecureStore adapter for Supabase auth
const ExpoSecureStoreAdapter = {
    getItem: async (key: string) => {
        return await SecureStore.getItemAsync(key)
    },
    setItem: async (key: string, value: string) => {
        await SecureStore.setItemAsync(key, value)
    },
    removeItem: async (key: string) => {
        await SecureStore.deleteItemAsync(key)
    },
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: ExpoSecureStoreAdapter,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
})

// Ensures new records don't collide with desktop-synced explicit IDs
export const safeInsert = async (table: string, payload: any): Promise<any> => {
    // Retry mechanism up to 3 times to get a fresh ID
    for (let i = 0; i < 3; i++) {
        const { data: maxRecord, error: maxErr } = await supabase
            .from(table)
            .select('id')
            .order('id', { ascending: false })
            .limit(1)
            .maybeSingle()

        if (maxErr && maxErr.code !== 'PGRST116') throw maxErr

        const nextId = (maxRecord?.id || 0) + 1

        // Handle arrays (bulk inserts) vs single object inserts
        let finalPayload
        if (Array.isArray(payload)) {
            finalPayload = payload.map((p, idx) => ({ ...p, id: nextId + idx }))
        } else {
            finalPayload = { ...payload, id: nextId }
        }

        const { data, error } = await supabase.from(table).insert(finalPayload).select()

        if (error) {
            // unique constraint violation code is 23505
            if (error.code === '23505') continue
            throw error
        }
        return { data, error: null }
    }
    throw new Error('Failed to generate safe ID after 3 attempts')
}
