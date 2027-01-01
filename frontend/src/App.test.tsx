import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { calculate } from './api'
import App from './App'

vi.mock('./api', () => ({
    calculate: vi.fn(),
}))

const calculateMock = vi.mocked(calculate)

afterEach(() => {
    cleanup()
    vi.resetAllMocks()
})

describe('Calculator interface', () => {
    it('renders the calculator form', () => {
        render(<App />)

        expect(screen.getByLabelText('First number')).toBeInTheDocument()
        expect(screen.getByLabelText('Second number')).toBeInTheDocument()
        expect(screen.getByLabelText('Operation')).toBeInTheDocument()
        expect(screen.getByRole('button', {
            name: 'Calculate',
        })).toBeInTheDocument()
    })

    it('displays the calculation result', async () => {
        calculateMock.mockResolvedValue(50)

        const user = userEvent.setup()

        render(<App />)

        await user.type(screen.getByLabelText('First number'), '10')
        await user.type(screen.getByLabelText('Second number'), '5')
        await user.selectOptions(
            screen.getByLabelText('Operation'),
            'multiply'
        )

        await user.click(screen.getByRole('button', {
            name: 'Calculate',
        }))

        expect(calculateMock).toHaveBeenCalledWith(10, 5, 'multiply')
        expect(await screen.findByRole('status')).toHaveTextContent('50')
    })

    it('validates missing operands', async () => {
        const user = userEvent.setup()

        render(<App />)

        await user.click(screen.getByRole('button', {
            name: 'Calculate',
        }))

        expect(screen.getByRole('alert'))
            .toHaveTextContent('Both numbers are required')

        expect(calculateMock).not.toHaveBeenCalled()
    })

    it('displays backend errors', async () => {
        calculateMock.mockRejectedValue(
            new Error('division by zero')
        )

        const user = userEvent.setup()

        render(<App />)

        await user.type(screen.getByLabelText('First number'), '10')
        await user.type(screen.getByLabelText('Second number'), '0')
        await user.selectOptions(
            screen.getByLabelText('Operation'),
            'divide'
        )

        await user.click(screen.getByRole('button', {
            name: 'Calculate',
        }))

        expect(await screen.findByRole('alert'))
            .toHaveTextContent('division by zero')
    })
})