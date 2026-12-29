/** Compare a Node version (`v22.19.0` or `22.19.0`) against a minimum. */
export const isNodeVersionAtLeast = (version: string, min: string): boolean => {
    const v = version.replace(/^v/, '').split('.').map(Number)
    const m = min.split('.').map(Number)
    for (let i = 0; i < m.length; i++) {
        if ((v[i] || 0) !== m[i]) return (v[i] || 0) > m[i]
    }
    return true
}
