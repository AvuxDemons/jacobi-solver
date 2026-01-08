import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { formatNumber, getVariableName } from "@/lib/jacobi"
import { CheckCircle2, XCircle, AlertTriangle, Target } from "lucide-react"

export function ResultsPanel() {
    const { result, error, decimalPrecision } = useCalculatorStore()
    const { t } = useLanguageStore()

    if (!result && !error) return null

    if (error) {
        return (
            <Card className="border-destructive/50 bg-destructive/5">
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-destructive/10 text-destructive">
                            <AlertTriangle className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-lg text-destructive">Error</CardTitle>
                            <CardDescription className="text-destructive/80">
                                {t(error as "results.zeroDiag" | "results.notDominant")}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>
        )
    }

    if (!result) return null

    const { solution, iterationsData, converged } = result

    return (
        <Card className={converged ? "border-green-500/50 bg-green-500/5" : "border-yellow-500/50 bg-yellow-500/5"}>
            <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-md ${converged ? 'bg-green-500/10 text-green-600' : 'bg-yellow-500/10 text-yellow-600'}`}>
                            {converged ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        </div>
                        <div>
                            <CardTitle className={`text-lg ${converged ? 'text-green-600' : 'text-yellow-600'}`}>
                                {converged ? t("results.found") : t("results.notFound")}
                            </CardTitle>
                            <CardDescription>
                                {t("results.iterations", { n: iterationsData.length })}
                            </CardDescription>
                        </div>
                    </div>
                    <Badge variant={converged ? "success" : "warning"}>
                        {converged ? t("results.converged") : t("results.notConverged")}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                    {/* Solution Values */}
                    <div className="space-y-2">
                        <h4 className="flex items-center gap-2 text-sm font-semibold">
                            <Target className="h-4 w-4 text-primary" />
                            {t("results.solution")}
                        </h4>
                        <div className="grid gap-2">
                            {solution.map((value, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between rounded-md border bg-background/50 px-3 py-2"
                                >
                                    <span className="font-medium">{getVariableName(index)}</span>
                                    <code className="rounded bg-primary/10 px-2 py-1 font-mono text-sm font-semibold text-primary">
                                        {formatNumber(value, decimalPrecision)}
                                    </code>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Final Errors */}
                    <div className="space-y-2">
                        <h4 className="flex items-center gap-2 text-sm font-semibold">
                            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                            {t("results.errors")}
                        </h4>
                        <div className="grid gap-2">
                            {iterationsData.length > 0 && iterationsData[iterationsData.length - 1].error.allErrors.map((err, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between rounded-md border bg-background/50 px-3 py-2"
                                >
                                    <span className="text-muted-foreground">{getVariableName(index)}</span>
                                    <code className="font-mono text-sm">
                                        {formatNumber(err, decimalPrecision)}
                                    </code>
                                </div>
                            ))}
                            <div className="mt-2 flex items-center justify-between rounded-md border-2 border-primary/30 bg-primary/5 px-3 py-2">
                                <span className="font-medium">{t("results.maxError")}</span>
                                <code className="rounded bg-primary/10 px-2 py-1 font-mono text-sm font-bold">
                                    {formatNumber(iterationsData[iterationsData.length - 1]?.error.maxError || 0, decimalPrecision)}
                                </code>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
