import { useState } from 'react'
import type { FormEvent } from 'react'
import { calculate } from './api'
import type { Operation } from './api'
import './App.css'

function App() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [operation, setOperation] = useState<Operation>('add')
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError(null)
    setResult(null)

    if (a.trim() === '' || b.trim() === '') {
      setError('Both numbers are required')
      return
    }

    const firstNumber = Number(a)
    const secondNumber = Number(b)

    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
      setError('Please enter valid numbers')
      return
    }

    setLoading(true)

    try {
      const value = await calculate(
        firstNumber,
        secondNumber,
        operation
      )

      setResult(value)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="calculator">
      <h1>Calculator</h1>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={loading}>
          <label htmlFor="first-number">First number</label>
          <input
            id="first-number"
            type="number"
            step="any"
            value={a}
            onChange={(event) => setA(event.target.value)}
          />

          <label htmlFor="second-number">Second number</label>
          <input
            id="second-number"
            type="number"
            step="any"
            value={b}
            onChange={(event) => setB(event.target.value)}
          />

          <label htmlFor="operation">Operation</label>
          <select
            id="operation"
            value={operation}
            onChange={(event) =>
              setOperation(event.target.value as Operation)
            }
          >
            <option value="add">Addition (+)</option>
            <option value="subtract">Subtraction (-)</option>
            <option value="multiply">Multiplication (×)</option>
            <option value="divide">Division (÷)</option>
          </select>

          <button type="submit">
            {loading ? 'Calculating...' : 'Calculate'}
          </button>
        </fieldset>
      </form>

      {error !== null && (
        <p className="error" role="alert">{error}</p>
      )}

      {result !== null && (
        <div className="result" role="status">
          <span>Result</span>
          <strong>{result}</strong>
        </div>
      )}
    </main>
  )
}

export default App