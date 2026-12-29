import { describe, expect, it } from 'vitest'

import { isNodeVersionAtLeast } from './node-version'

describe('isNodeVersionAtLeast', () => {
    it.each([
        ['v22.19.0', true],
        ['v22.20.1', true],
        ['v24.0.0', true],
        ['v22.18.9', false],
        ['v20.19.0', false],
        ['22.19.0', true],
    ])('%s >= 22.19.0 → %s', (version, expected) => {
        expect(isNodeVersionAtLeast(version, '22.19.0')).toBe(expected)
    })
})
