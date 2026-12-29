import { describe, expect, it } from 'vitest'

import { extractLatestChangelog } from './changelog'

const md = `# ecoindex-app

## 0.13.0

### Minor Changes

- abc1234: New feature

## 0.12.4

### Patch Changes

- b61f287: version bump

## 0.12.3

### Patch Changes

- Update deps.
`

describe('extractLatestChangelog', () => {
    it('keeps only the N latest versions, without the title', () => {
        const out = extractLatestChangelog(md, 2)
        expect(out).toContain('## 0.13.0')
        expect(out).toContain('## 0.12.4')
        expect(out).not.toContain('0.12.3')
        expect(out).not.toContain('# ecoindex-app')
    })

    it('strips changeset commit hashes', () => {
        const out = extractLatestChangelog(md, 2)
        expect(out).toContain('- New feature')
        expect(out).toContain('- version bump')
        expect(out).not.toMatch(/abc1234|b61f287/)
    })
})
