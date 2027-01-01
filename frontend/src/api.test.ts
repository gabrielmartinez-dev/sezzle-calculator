import { afterEach, describe, expect, it, vi } from 'vitest'
import { calculate } from './api'

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('Calculator API', () => {
    it('returns the calculation result', async () => {
        const fetchMock = vi.fn().mockResolvedValue(
            new Response('{"result":50}', { status: 200 })
        )

        vi.stubGlobal('fetch', fetchMock)

        const result = await calculate(10, 5, 'multiply')

        expect(result).toBe(50)
        expect(fetchMock).toHaveBeenCalledWith('/api/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                a: 10,
                b: 5,
                operation: 'multiply',
            }),
        })
    })

    it('handles backend errors', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
            new Response('{"error":"division by zero"}', {
                status: 400,
            })
        ))

        await expect(calculate(10, 0, 'divide'))
            .rejects.toThrow('division by zero')
    })

    it('rejects invalid server responses', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
            new Response('{"result":"invalid"}', {
                status: 200,
            })
        ))

        await expect(calculate(10, 5, 'add'))
            .rejects.toThrow('Invalid response from server')
    })

    it('handles network failures', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(
            new Error('Network error')
        ))

        await expect(calculate(10, 5, 'add'))
            .rejects.toThrow('Network error')
    })
})