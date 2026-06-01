export function formatAppPath(absolutePath: string | null | undefined): string {
    if (!absolutePath) return ''
    if (absolutePath.startsWith('http')) return absolutePath
    if (absolutePath.startsWith('app-data://') || absolutePath.startsWith('data:')) return absolutePath

    // Local path usually contains 'quran-school-manager' (the app name)
    const appDirName = 'quran-school-manager'
    const index = absolutePath.indexOf(appDirName)

    if (index !== -1) {
        // Extract the part after the app name (e.g., /students/...)
        const relativePath = absolutePath.substring(index + appDirName.length).replace(/\\/g, '/')
        return `app-data://${relativePath.startsWith('/') ? relativePath.substring(1) : relativePath}`
    }

    return absolutePath
}
