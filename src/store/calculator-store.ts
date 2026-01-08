import { create } from 'zustand'
import { JacobiSolver, type JacobiResult } from '@/lib/jacobi'

interface CalculatorState {
    // Dimensions
    rows: number
    cols: number

    // Matrix data
    coefficients: number[][]
    constants: number[]
    initialGuess: number[]

    // Settings
    maxIterations: number
    tolerance: number
    decimalPrecision: number

    // Results
    result: JacobiResult | null
    isCalculating: boolean
    error: string | null

    // Actions
    setDimensions: (rows: number, cols: number) => void
    setCoefficient: (row: number, col: number, value: number) => void
    setConstant: (row: number, value: number) => void
    setInitialGuess: (index: number, value: number) => void
    setMaxIterations: (value: number) => void
    setTolerance: (value: number) => void
    setDecimalPrecision: (value: number) => void
    solve: () => void
    reset: () => void
    clearResults: () => void
}

const createInitialMatrix = (rows: number, cols: number): number[][] => {
    return Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => 0)
    )
}

const createInitialVector = (size: number): number[] => {
    return Array.from({ length: size }, () => 0)
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
    // Initial state
    rows: 3,
    cols: 3,
    coefficients: createInitialMatrix(3, 3),
    constants: createInitialVector(3),
    initialGuess: createInitialVector(3),
    maxIterations: 50,
    tolerance: 0.0001,
    decimalPrecision: 6,
    result: null,
    isCalculating: false,
    error: null,

    // Actions
    setDimensions: (rows: number, _cols: number) => {
        // Ensure minimum size of 2x2 and maximum of 10x10
        // For Jacobi method, we need a square matrix, so we use rows for both dimensions
        const size = Math.max(2, Math.min(10, rows))

        set({
            rows: size,
            cols: size,
            coefficients: createInitialMatrix(size, size),
            constants: createInitialVector(size),
            initialGuess: createInitialVector(size),
            result: null,
            error: null
        })
    },

    setCoefficient: (row: number, col: number, value: number) => {
        const { coefficients } = get()
        const newCoefficients = coefficients.map((r, i) =>
            i === row ? r.map((c, j) => j === col ? value : c) : [...r]
        )
        set({ coefficients: newCoefficients, result: null, error: null })
    },

    setConstant: (row: number, value: number) => {
        const { constants } = get()
        const newConstants = constants.map((c, i) => i === row ? value : c)
        set({ constants: newConstants, result: null, error: null })
    },

    setInitialGuess: (index: number, value: number) => {
        const { initialGuess } = get()
        const newGuess = initialGuess.map((g, i) => i === index ? value : g)
        set({ initialGuess: newGuess, result: null, error: null })
    },

    setMaxIterations: (value: number) => {
        set({ maxIterations: Math.max(1, Math.min(1000, value)), result: null })
    },

    setTolerance: (value: number) => {
        set({ tolerance: Math.max(0.0000001, value), result: null })
    },

    setDecimalPrecision: (value: number) => {
        set({ decimalPrecision: Math.max(1, Math.min(15, value)) })
    },

    solve: () => {
        const { coefficients, constants, initialGuess, maxIterations, tolerance } = get()

        set({ isCalculating: true, error: null })

        try {
            const solver = new JacobiSolver({
                coefficients,
                constants,
                initialGuess,
                maxIterations,
                tolerance
            })

            // Check for zero diagonal
            if (solver.hasZeroDiagonal()) {
                set({
                    error: 'results.zeroDiag',
                    isCalculating: false,
                    result: null
                })
                return
            }

            // Warn if not diagonally dominant (but still try to solve)
            const isDiagonallyDominant = solver.isDiagonallyDominant()

            const result = solver.solve()

            if (!result.converged && !isDiagonallyDominant) {
                set({
                    result,
                    error: 'results.notDominant',
                    isCalculating: false
                })
            } else {
                set({ result, isCalculating: false })
            }
        } catch (e) {
            set({
                error: e instanceof Error ? e.message : 'An error occurred',
                isCalculating: false
            })
        }
    },

    reset: () => {
        set({
            rows: 3,
            cols: 3,
            coefficients: createInitialMatrix(3, 3),
            constants: createInitialVector(3),
            initialGuess: createInitialVector(3),
            maxIterations: 50,
            tolerance: 0.0001,
            decimalPrecision: 6,
            result: null,
            error: null
        })
    },

    clearResults: () => {
        set({ result: null, error: null })
    }
}))
