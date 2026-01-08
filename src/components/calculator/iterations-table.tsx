import { useState } from "react"
import { InlineMath, BlockMath } from "react-katex"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { formatNumber, getVariableName } from "@/lib/jacobi"
import { ChevronDown, ChevronUp, Eye, EyeOff, List, Info } from "lucide-react"

export function IterationsTable() {
    const { result, decimalPrecision, rows } = useCalculatorStore()
    const { t } = useLanguageStore()
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
    const [showAll, setShowAll] = useState(false)

    if (!result || result.iterationsData.length === 0) return null

    const { iterationsData } = result
    const displayData = showAll ? iterationsData : iterationsData.slice(0, 10)
    const hasMore = iterationsData.length > 10

    const toggleRow = (index: number) => {
        const newExpanded = new Set(expandedRows)
        if (newExpanded.has(index)) {
            newExpanded.delete(index)
        } else {
            newExpanded.add(index)
        }
        setExpandedRows(newExpanded)
    }

    const toggleAll = () => {
        if (expandedRows.size === displayData.length) {
            setExpandedRows(new Set())
        } else {
            setExpandedRows(new Set(displayData.map((_, i) => i)))
        }
    }

    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                            <List className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{t("iter.title")}</CardTitle>
                            <CardDescription>{t("iter.total", { n: iterationsData.length })}</CardDescription>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleAll}
                        className="gap-2"
                    >
                        {expandedRows.size === displayData.length ? (
                            <>
                                <EyeOff className="h-4 w-4" />
                                {t("iter.collapseAll")}
                            </>
                        ) : (
                            <>
                                <Eye className="h-4 w-4" />
                                {t("iter.expandAll")}
                            </>
                        )}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50">
                                <TableHead className="w-20 text-center">{t("iter.iteration")}</TableHead>
                                {Array.from({ length: rows }).map((_, index) => (
                                    <TableHead key={index} className="text-center">
                                        {getVariableName(index)}
                                    </TableHead>
                                ))}
                                <TableHead className="text-center">Max Error</TableHead>
                                <TableHead className="w-16 text-center">{t("iter.details")}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {displayData.map((iteration, idx) => (
                                <Collapsible key={idx} open={expandedRows.has(idx)} asChild>
                                    <>
                                        <TableRow
                                            className={`transition-colors ${idx === iterationsData.length - 1
                                                ? 'bg-primary/5 font-medium'
                                                : ''
                                                }`}
                                        >
                                            <TableCell className="text-center font-medium">
                                                {iteration.iteration}
                                            </TableCell>
                                            {iteration.x.current.map((value, i) => (
                                                <TableCell key={i} className="text-center font-mono text-sm">
                                                    {formatNumber(value, decimalPrecision)}
                                                </TableCell>
                                            ))}
                                            <TableCell className="text-center font-mono text-sm">
                                                {formatNumber(iteration.error.maxError, decimalPrecision)}
                                            </TableCell>
                                            <TableCell className="text-center">
                                                <CollapsibleTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => toggleRow(idx)}
                                                    >
                                                        {expandedRows.has(idx) ? (
                                                            <ChevronUp className="h-4 w-4" />
                                                        ) : (
                                                            <ChevronDown className="h-4 w-4" />
                                                        )}
                                                    </Button>
                                                </CollapsibleTrigger>
                                            </TableCell>
                                        </TableRow>
                                        <CollapsibleContent asChild>
                                            <TableRow className="bg-muted/30">
                                                <TableCell colSpan={rows + 3}>
                                                    <div className="space-y-4 p-4">
                                                        {/* Calculation Formulas - Prominent Section */}
                                                        <div className="space-y-3">
                                                            <h4 className="flex items-center gap-2 text-sm font-semibold text-primary">
                                                                <Info className="h-4 w-4" />
                                                                {t("iter.formula", { n: iteration.iteration })}
                                                            </h4>
                                                            <div className="rounded-lg border bg-muted/50 p-4 space-y-4">
                                                                {iteration.calculations.map((calc, i) => (
                                                                    <div key={i} className="space-y-3 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                                                                        <div className="flex items-center gap-2">
                                                                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                                                                {i + 1}
                                                                            </span>
                                                                            <span className="font-semibold">{t("iter.calculating")} <InlineMath math={`x_{${i + 1}}`} /></span>
                                                                        </div>

                                                                        {/* Generic Formula */}
                                                                        <div className="ml-8 rounded-lg bg-background/80 p-3 border">
                                                                            <span className="text-xs text-muted-foreground block mb-2">{t("iter.formulaLabel")}</span>
                                                                            <BlockMath math={`x_{${i + 1}}^{(k+1)} = \\frac{b_{${i + 1}} - \\sum_{j \\neq ${i + 1}} a_{${i + 1}j} \\cdot x_j^{(k)}}{a_{${i + 1}${i + 1}}}`} />
                                                                        </div>

                                                                        {/* Final Calculation */}
                                                                        <div className="ml-8 rounded-lg bg-primary/10 p-3 border border-primary/30">
                                                                            <span className="text-xs text-muted-foreground block mb-2">{t("iter.calculation")}</span>
                                                                            <BlockMath math={`x_{${i + 1}} = \\frac{${formatNumber(calc.numerator + calc.sumValue, decimalPrecision)} - ${formatNumber(calc.sumValue, decimalPrecision)}}{${calc.denominator}} = \\frac{${formatNumber(calc.numerator, decimalPrecision)}}{${calc.denominator}} = \\boxed{${formatNumber(calc.result, decimalPrecision)}}`} />
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Values Comparison Grid */}
                                                        <div className="grid gap-4 md:grid-cols-3">
                                                            {/* Previous Values */}
                                                            <div className="space-y-2 rounded-lg border p-3">
                                                                <h4 className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                                                                    {t("iter.previous")} (x<sup>{iteration.iteration - 1}</sup>)
                                                                </h4>
                                                                <div className="grid gap-1">
                                                                    {iteration.x.previous.map((val, i) => (
                                                                        <div key={i} className="flex justify-between text-sm">
                                                                            <span>{getVariableName(i)}:</span>
                                                                            <code className="font-mono">{formatNumber(val, decimalPrecision)}</code>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Current Values */}
                                                            <div className="space-y-2 rounded-lg border border-primary/50 bg-primary/5 p-3">
                                                                <h4 className="flex items-center gap-2 text-xs font-semibold text-primary">
                                                                    {t("iter.current")} (x<sup>{iteration.iteration}</sup>)
                                                                </h4>
                                                                <div className="grid gap-1">
                                                                    {iteration.x.current.map((val, i) => (
                                                                        <div key={i} className="flex justify-between text-sm">
                                                                            <span>{getVariableName(i)}:</span>
                                                                            <code className="font-mono font-semibold">{formatNumber(val, decimalPrecision)}</code>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Individual Errors */}
                                                            <div className="space-y-2 rounded-lg border p-3">
                                                                <h4 className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                                                                    Errors |x<sup>{iteration.iteration}</sup> - x<sup>{iteration.iteration - 1}</sup>|
                                                                </h4>
                                                                <div className="grid gap-1">
                                                                    {iteration.error.allErrors.map((err, i) => (
                                                                        <div key={i} className="flex justify-between text-sm">
                                                                            <span>{getVariableName(i)}:</span>
                                                                            <code className="font-mono">{formatNumber(err, decimalPrecision)}</code>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        </CollapsibleContent>
                                    </>
                                </Collapsible>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                {hasMore && (
                    <div className="mt-4 flex justify-center">
                        <Button
                            variant="outline"
                            onClick={() => setShowAll(!showAll)}
                            className="gap-2"
                        >
                            {showAll ? (
                                <>
                                    <ChevronUp className="h-4 w-4" />
                                    {t("iter.showLess")}
                                </>
                            ) : (
                                <>
                                    <ChevronDown className="h-4 w-4" />
                                    {t("iter.showMore", { n: iterationsData.length - 10 })}
                                </>
                            )}
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
