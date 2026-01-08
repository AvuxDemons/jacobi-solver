import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { getVariableName } from "@/lib/jacobi"
import { Table2 } from "lucide-react"

export function MatrixInput() {
    const { rows, cols, coefficients, constants, setCoefficient, setConstant } = useCalculatorStore()
    const { t } = useLanguageStore()

    const handleCoefficientChange = (row: number, col: number, value: string) => {
        const num = parseFloat(value)
        setCoefficient(row, col, isNaN(num) ? 0 : num)
    }

    const handleConstantChange = (row: number, value: string) => {
        const num = parseFloat(value)
        setConstant(row, isNaN(num) ? 0 : num)
    }

    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        <Table2 className="h-4 w-4" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{t("matrix.title")}</CardTitle>
                        <CardDescription>{t("matrix.subtitle")}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4">
                <div className="flex flex-col items-center overflow-x-auto">
                    {/* Header row with variable names */}
                    <div className="mb-2 flex items-center gap-1">
                        <div className="w-8" /> {/* Spacer for row label */}
                        {Array.from({ length: cols }).map((_, colIndex) => (
                            <div
                                key={colIndex}
                                className="w-16 text-center text-xs font-medium text-muted-foreground"
                            >
                                {getVariableName(colIndex)}
                            </div>
                        ))}
                        <div className="mx-2 text-muted-foreground">=</div>
                        <div className="w-16 text-center text-xs font-medium text-muted-foreground">
                            b
                        </div>
                    </div>

                    {/* Matrix rows */}
                    {Array.from({ length: rows }).map((_, rowIndex) => (
                        <div key={rowIndex} className="flex items-center gap-1 mb-1">
                            <div className="w-8 text-right text-xs text-muted-foreground pr-2">
                                {rowIndex + 1}
                            </div>
                            {Array.from({ length: cols }).map((_, colIndex) => (
                                <Input
                                    key={`${rowIndex}-${colIndex}`}
                                    type="number"
                                    value={coefficients[rowIndex]?.[colIndex] || 0}
                                    onChange={(e) => handleCoefficientChange(rowIndex, colIndex, e.target.value)}
                                    className={`w-16 text-center text-sm ${rowIndex === colIndex
                                        ? 'border-blue-500/50 bg-blue-500/5 font-semibold'
                                        : ''
                                        }`}
                                    step="any"
                                />
                            ))}
                            <div className="mx-2 text-muted-foreground">=</div>
                            <Input
                                type="number"
                                value={constants[rowIndex] || 0}
                                onChange={(e) => handleConstantChange(rowIndex, e.target.value)}
                                className="w-16 text-center text-sm border-green-500/50 bg-green-500/5"
                                step="any"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1">
                        <div className="inline-block h-2 w-2 rounded-full bg-blue-500/50 mr-1"></div>
                        <p className="text-xs text-muted-foreground">
                            {t("matrix.diagonal")}
                        </p>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="inline-block h-2 w-2 rounded-full bg-green-500/50 mx-1 ml-3"></div>
                        <p className="text-xs text-muted-foreground">
                            {t("matrix.constants")}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
