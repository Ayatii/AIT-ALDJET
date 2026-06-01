const { PrismaClient } = require('./node_modules/.prisma/client')
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: 'e:/ait aldjet backup/AIT ALDJET/.env' })

let supaKey = process.env.VITE_SUPABASE_ANON_KEY
let supaUrl = process.env.VITE_SUPABASE_URL

if (!supaKey) {
    const fs = require('fs')
    try {
        const text = fs.readFileSync('e:/ait aldjet backup/AIT ALDJET/src/renderer/services/supabaseClient.ts', 'utf8')
        const keyMatch = text.match(/supabaseKey\s*=\s*['"]([^'"]+)['"]/)
        const urlMatch = text.match(/supabaseUrl\s*=\s*['"]([^'"]+)['"]/)
        if (keyMatch) supaKey = keyMatch[1]
        if (urlMatch) supaUrl = urlMatch[1]
    } catch (e) { }
}

const prisma = new PrismaClient()
const supabase = createClient(supaUrl, supaKey)

async function debugData() {
    console.log('--- Desktop SQLite Student 7 (Sid Ali) ---')
    try {
        const desktopStu = await prisma.student.findUnique({
            where: { id: 7 },
            include: {
                group: {
                    include: {
                        teacher: true
                    }
                },
                parent: true
            }
        })
        console.log(JSON.stringify(desktopStu, null, 2))

        console.log('\n--- Supabase Student 7 ---')
        const { data: supaStu } = await supabase.from('students').select('*').eq('id', 7).single()
        console.log(JSON.stringify(supaStu, null, 2))

    } catch (e) { console.error('Error:', e) }
    finally { await prisma.$disconnect() }
}

debugData()
