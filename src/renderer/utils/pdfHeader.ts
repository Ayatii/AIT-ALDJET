import { getSettings } from '../services/database'

export interface PDFHeaderResult {
    settings: any
    logoImg: HTMLImageElement | null
    headerEndY: number // Y position where the header ends, so content starts below
}

/**
 * Draws a standardized header on every PDF canvas.
 * Layout (Portrait A4 2480×3508):
 *   - Logo (200×200) top-right
 *   - School Name: bold 70px, centered
 *   - Address + Phone: 38px, centered
 *   - Page-specific title: bold 55px, centered
 *   - Date line: 38px, centered
 *   - Decorative separator line
 *
 * For Landscape (3508×2480), sizes remain the same for consistency.
 */
export async function drawPDFHeader(
    ctx: CanvasRenderingContext2D,
    canvasWidth: number,
    pageTitle: string,
    dateLine?: string
): Promise<PDFHeaderResult> {
    const settings = await getSettings()

    // Font stack
    const font = '"Cairo", "Segoe UI", Tahoma, serif'

    // Preload Logo
    let logoImg: HTMLImageElement | null = null
    if (settings?.schoolLogo) {
        try {
            const img = new Image()
            img.src = settings.schoolLogo
            await new Promise((resolve, reject) => {
                img.onload = resolve
                img.onerror = reject
            })
            logoImg = img
        } catch (e) {
            console.error('Logo load fail', e)
        }
    }

    // Draw Logo (top-right)
    if (logoImg) {
        const logoSize = 200
        ctx.drawImage(logoImg, canvasWidth - logoSize - 100, 50, logoSize, logoSize)
    }

    // School Name
    ctx.textAlign = 'center'
    ctx.fillStyle = '#0f4c81'
    ctx.font = `bold 70px ${font}`
    ctx.fillText(settings?.schoolName || 'المدرسة القرآنية', canvasWidth / 2, 150)

    // Address & Phone (single line)
    let infoLine = ''
    if (settings?.schoolAddress) infoLine += settings.schoolAddress
    if (settings?.schoolPhone) {
        if (infoLine) infoLine += '  |  '
        infoLine += `الهاتف: ${settings.schoolPhone}`
    }
    let currentY = 150
    if (infoLine) {
        currentY = 220
        ctx.font = `38px ${font}`
        ctx.fillStyle = '#64748b'
        ctx.fillText(infoLine, canvasWidth / 2, currentY)
    }

    // Separator line
    const sepY = currentY + 50
    ctx.beginPath()
    ctx.strokeStyle = '#e2e8f0'
    ctx.lineWidth = 3
    ctx.moveTo(200, sepY)
    ctx.lineTo(canvasWidth - 200, sepY)
    ctx.stroke()

    // Page Title
    const titleY = sepY + 80
    ctx.fillStyle = '#1e293b'
    ctx.font = `bold 55px ${font}`
    ctx.textAlign = 'center'
    ctx.fillText(pageTitle, canvasWidth / 2, titleY)

    // Date line
    let headerEndY = titleY + 30
    if (dateLine) {
        headerEndY = titleY + 60
        ctx.font = `38px ${font}`
        ctx.fillStyle = '#94a3b8'
        ctx.fillText(dateLine, canvasWidth / 2, headerEndY)
        headerEndY += 40
    } else {
        headerEndY += 40
    }

    return { settings, logoImg, headerEndY }
}

/**
 * Draws a standardized footer on every PDF canvas.
 */
export function drawPDFFooter(
    ctx: CanvasRenderingContext2D,
    canvasWidth: number,
    canvasHeight: number,
    currentPage: number,
    totalPages: number
) {
    const font = '"Cairo", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#94a3b8'
    ctx.font = `36px ${font}`
    ctx.fillText(`صفحة ${currentPage} من ${totalPages}`, canvasWidth / 2, canvasHeight - 80)
}
