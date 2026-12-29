/**
 * Extract the `count` latest version sections from a changesets CHANGELOG.md,
 * without the document title and the changeset commit hashes.
 */
export const extractLatestChangelog = (md: string, count: number): string =>
    md
        .split(/^(?=## )/m)
        .slice(1, count + 1)
        .join('')
        .replace(/^(\s*- )[0-9a-f]{7,40}: /gm, '$1')
        .trim()
