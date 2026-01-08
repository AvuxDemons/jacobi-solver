export interface CalculationStep {
    variableIndex: number
    formula: string           // Generic formula: xᵢ = (bᵢ - Σ(aᵢⱼ × xⱼ)) / aᵢᵢ
    substituted: string       // Formula with actual values substituted
    sumTerms: string[]        // Individual sum terms: aᵢⱼ × xⱼ
    sumValue: number          // Total sum value
    numerator: number         // bᵢ - sum
    denominator: number       // aᵢᵢ
    result: number            // Final computed value
}

export interface IterationData {
    iteration: number
    error: {
        maxError: number
        allErrors: number[]
    }
    x: {
        previous: number[]
        current: number[]
    }
    calculations: CalculationStep[]
}

export interface JacobiResult {
    solution: number[]
    iterationsData: IterationData[]
    converged: boolean
}

export interface JacobiInput {
    coefficients: number[][]
    constants: number[]
    initialGuess: number[]
    maxIterations: number
    tolerance: number
}

export class JacobiSolver {
    private coefficients: number[][]
    private constants: number[]
    private initialGuess: number[]
    private maxIterations: number
    private tolerance: number
    private n: number

    constructor(input: JacobiInput) {
        this.coefficients = input.coefficients
        this.constants = input.constants
        this.initialGuess = [...input.initialGuess]
        this.maxIterations = input.maxIterations
        this.tolerance = input.tolerance
        this.n = input.coefficients.length
    }

    /**
     * Check if the matrix is diagonally dominant
     * This is a sufficient (but not necessary) condition for convergence
     */
    isDiagonallyDominant(): boolean {
        for (let i = 0; i < this.n; i++) {
            let diagonalValue = Math.abs(this.coefficients[i][i])
            let rowSum = 0

            for (let j = 0; j < this.n; j++) {
                if (i !== j) {
                    rowSum += Math.abs(this.coefficients[i][j])
                }
            }

            if (diagonalValue <= rowSum) {
                return false
            }
        }
        return true
    }

    /**
     * Check if any diagonal element is zero (which would cause division by zero)
     */
    hasZeroDiagonal(): boolean {
        for (let i = 0; i < this.n; i++) {
            if (this.coefficients[i][i] === 0) {
                return true
            }
        }
        return false
    }

    solve(): JacobiResult {
        // Check for zero diagonal
        if (this.hasZeroDiagonal()) {
            return {
                solution: [],
                iterationsData: [],
                converged: false
            }
        }

        let x = [...this.initialGuess]
        const iterationsData: IterationData[] = []

        for (let k = 0; k < this.maxIterations; k++) {
            const xNew: number[] = new Array(this.n).fill(0)
            const calculations: CalculationStep[] = []

            // Jacobi iteration formula: x_i^(k+1) = (b_i - Σ(a_ij * x_j^(k))) / a_ii
            for (let i = 0; i < this.n; i++) {
                let sum = 0
                const sumTerms: string[] = []

                for (let j = 0; j < this.n; j++) {
                    if (j !== i) {
                        const term = this.coefficients[i][j] * x[j]
                        sum += term
                        sumTerms.push(`(${this.coefficients[i][j]} × ${formatNumber(x[j], 6)})`)
                    }
                }

                const numerator = this.constants[i] - sum
                const denominator = this.coefficients[i][i]
                xNew[i] = numerator / denominator

                // Build formula strings
                const varName = getVariableName(i)
                const formula = `${varName} = (b${i + 1} - Σ(a${i + 1}j × xj)) / a${i + 1}${i + 1}`
                const substituted = `${varName} = (${this.constants[i]} - ${formatNumber(sum, 6)}) / ${denominator} = ${formatNumber(xNew[i], 6)}`

                calculations.push({
                    variableIndex: i,
                    formula,
                    substituted,
                    sumTerms,
                    sumValue: sum,
                    numerator,
                    denominator,
                    result: xNew[i]
                })
            }

            // Calculate errors
            let maxError = 0
            const allErrors: number[] = []

            for (let i = 0; i < this.n; i++) {
                const error = Math.abs(xNew[i] - x[i])
                allErrors.push(error)
                maxError = Math.max(maxError, error)
            }

            // Store iteration data
            iterationsData.push({
                iteration: k + 1,
                error: {
                    maxError,
                    allErrors
                },
                x: {
                    previous: [...x],
                    current: [...xNew]
                },
                calculations
            })

            // Check for convergence
            if (maxError < this.tolerance) {
                return {
                    solution: xNew,
                    iterationsData,
                    converged: true
                }
            }

            // Check for NaN or Infinity (divergence)
            if (xNew.some(val => !isFinite(val))) {
                return {
                    solution: [],
                    iterationsData,
                    converged: false
                }
            }

            x = xNew
        }

        // Max iterations reached without convergence
        return {
            solution: x,
            iterationsData,
            converged: false
        }
    }
}

/**
 * Helper function to format a number with specified decimal places
 */
export function formatNumber(value: number, decimals: number): string {
    if (!isFinite(value)) return "-"
    return value.toFixed(decimals)
}

/**
 * Generate variable names (x₁, x₂, x₃, ... or A, B, C, ...)
 */
export function getVariableName(index: number, style: 'subscript' | 'letter' = 'subscript'): string {
    if (style === 'letter') {
        return String.fromCharCode('A'.charCodeAt(0) + index)
    }
    const subscripts = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
    const indexStr = (index + 1).toString()
    const subscriptStr = indexStr.split('').map(d => subscripts[parseInt(d)]).join('')
    return `x${subscriptStr}`
}
