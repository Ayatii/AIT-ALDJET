// Script to add fontFamily + RTL + textAlign to all screen files
const fs = require('fs')
const path = require('path')

const screensDir = path.join(__dirname, 'ait_aldjet_rn', 'src', 'screens')

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8')
    const name = path.basename(filePath)

    // Skip already processed files 
    if (content.includes("from '../lib/globalStyles'") || content.includes("from '../../lib/globalStyles'")) {
        console.log(`  ⏩ ${name} — already has globalStyles import`)
        return
    }

    let changed = false

    // 1. Add import for F (font constants)
    const isSubDir = filePath.includes('admin') || filePath.includes('teacher')
    const importPath = isSubDir ? "../../lib/globalStyles" : "../lib/globalStyles"

    if (content.includes("from 'react-native'")) {
        content = content.replace(
            /from 'react-native'/,
            `from 'react-native'\nimport { F } from '${importPath}'`
        )
        changed = true
    }

    // 2. Replace fontWeight with fontFamily in styles
    // Replace fontWeight: '800' → fontFamily: F.xb (or Cairo_800ExtraBold)
    content = content.replace(/fontWeight:\s*'800'/g, "fontFamily: 'Cairo_800ExtraBold'")
    content = content.replace(/fontWeight:\s*'700'/g, "fontFamily: 'Cairo_700Bold'")
    content = content.replace(/fontWeight:\s*'600'/g, "fontFamily: 'Cairo_600SemiBold'")
    content = content.replace(/fontWeight:\s*'400'/g, "fontFamily: 'Cairo_400Regular'")

    // 3. Add textAlign: 'right' to all text-related styles that don't have it
    // Add writingDirection: 'rtl' to input styles
    const inputPattern = /fontSize:\s*\d+,([^}]*?)color:\s*'#111'/g
    content = content.replace(inputPattern, (match) => {
        if (!match.includes('textAlign')) {
            return match + ", textAlign: 'right', writingDirection: 'rtl'"
        }
        return match
    })

    // 4. Add textAlign: 'right' to styles with fontSize that don't have textAlign
    // For styles in StyleSheet.create blocks
    const styleBlockMatch = content.match(/StyleSheet\.create\(\{[\s\S]*?\}\)/)
    if (styleBlockMatch) {
        let styleBlock = styleBlockMatch[0]
        // For each style without textAlign that has a fontSize, add textAlign: 'right'
        // This is a broad approach
    }

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8')
        console.log(`  ✅ ${name} — updated`)
    } else {
        console.log(`  ⚠️ ${name} — no changes needed`)
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir)
    for (const file of files) {
        const full = path.join(dir, file)
        const stat = fs.statSync(full)
        if (stat.isDirectory()) {
            walkDir(full)
        } else if (file.endsWith('.tsx') && file !== 'StudentProfile.tsx') {
            processFile(full)
        }
    }
}

console.log('🔄 Processing all screens...')
walkDir(screensDir)
console.log('✅ Done!')
