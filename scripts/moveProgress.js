const fs = require('fs');
const path = 'e:/ait aldjet backup/AIT ALDJET/src/renderer/pages/Students/StudentProfile.tsx';
let content = fs.readFileSync(path, 'utf8');

// Normalize line endings to help match
content = content.replace(/\r\n/g, '\n');

// 1. Remove Progress tab button
content = content.replace(/\s*\{\s*id:\s*'progress',\s*icon:\s*CheckCircle,\s*label:\s*'التقدم'\s*\},\s*\n/, '\n');

// 2. Extract Progress Block
const progressTabStartStr = '{activeTab === \'progress\' && (';
const progressTabStart = content.indexOf(progressTabStartStr);
if (progressTabStart === -1) throw new Error('Progress tab not found');

// Find the end of the progress tab block by matching braces.
let openBraces = 0;
let progressTabEnd = -1;
for (let i = progressTabStart; i < content.length; i++) {
    if (content[i] === '{') openBraces++;
    if (content[i] === '}') {
        openBraces--;
        if (openBraces === 0) {
            progressTabEnd = i + 1;
            break;
        }
    }
}

if (progressTabEnd === -1) throw new Error('Progress tab end not found');

const progressBlockContentFull = content.substring(progressTabStart, progressTabEnd);

const summaryStartTag = '{/* Progress Summary */}';
const summaryStart = progressBlockContentFull.indexOf(summaryStartTag);
const summaryEndStr = '})()}';
const summaryEnd = progressBlockContentFull.lastIndexOf(summaryEndStr) + summaryEndStr.length;

if (summaryStart === -1 || summaryEnd === -1) throw new Error('Summary block not found inside Progress tab');

let summaryBlock = progressBlockContentFull.substring(summaryStart, summaryEnd);
// add some padding
summaryBlock = '                            ' + summaryBlock + '\n\n';

// 3. Remove the entire Progress tab block
const blockStartToRemove = content.lastIndexOf('\n', progressTabStart);
content = content.substring(0, blockStartToRemove > 0 ? blockStartToRemove : progressTabStart) + '\n' + content.substring(progressTabEnd);

// 4. Inject summaryBlock into Memorization tab
const memTabMatch = content.match(/\{activeTab === 'memorization' && \([\s\S]*?<div.*?>/);
if (!memTabMatch) throw new Error('Memorization tab start not found');

const insertPos = memTabMatch.index + memTabMatch[0].length;

content = content.substring(0, insertPos) + '\n' + summaryBlock + content.substring(insertPos);

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully moved progress bar into memorization tab.');
