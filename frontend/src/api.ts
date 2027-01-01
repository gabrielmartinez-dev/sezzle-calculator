export type Operation = 'add' | 'subtract' | 'multiply' | 'divide'

export async function calculate(
    a: number,
    b: number,
    operation: Operation
): Promise<number> {
    const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ a, b, operation }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || 'Calculation failed')
    }

    if (typeof data.result !== 'number' || !Number.isFinite(data.result)) {
        throw new Error('Invalid response from server')
    }

    return data.result
}