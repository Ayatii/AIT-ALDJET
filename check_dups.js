const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: 'e:/ait aldjet backup/AIT ALDJET/.env' })

const supaUrl = process.env.VITE_SUPABASE_URL || 'https://xpskpxnryyksnmbxokqw.supabase.co'
const supaKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supaKey) {
    console.log('No Supabase key found in process.env. Trying to extract from src/renderer/services/supabaseClient.ts...')
    const fs = require('fs')
    try {
        const text = fs.readFileSync('e:/ait aldjet backup/AIT ALDJET/src/renderer/services/supabaseClient.ts', 'utf8')
        const keyMatch = text.match(/supabaseKey\s*=\s*['"]([^'"]+)['"]/)
        const urlMatch = text.match(/supabaseUrl\s*=\s*['"]([^'"]+)['"]/)
        if (keyMatch) process.env.VITE_SUPABASE_ANON_KEY = keyMatch[1]
        if (urlMatch) process.env.VITE_SUPABASE_URL = urlMatch[1]
    } catch (e) { }
}

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY)

async function check() {
    // Let's check for stuent Sid Ali Nabulsi (id 7)
    const { data, error } = await supabase.from('memorization').select('*').eq('student_id', 7)

    if (error) {
        console.error('Error fetching:', error)
        return
    }

    console.log(`Found ${data.length} records.`)

    // Group by date + surah to find logical duplicates
    const grouped = {}
    data.forEach(r => {
        const key = `${r.date}_${r.surah}_${r.from_ayah || ''}_${r.to_ayah || ''}`
        if (!grouped[key]) grouped[key] = []
        grouped[key].push(r)
    })

    let dups = 0
    for (const [key, rows] of Object.entries(grouped)) {
        if (rows.length > 1) {
            dups++
            console.log(`\nDuplicate found! Key: ${key}`)
            rows.forEach((r, i) => {
                console.log(`  [${i + 1}] ID=${r.id}, Created=${r.created_at}`)
            })
        }
    }
    console.log(`\nFound ${dups} unique duplicate groups.`)
}

check()
