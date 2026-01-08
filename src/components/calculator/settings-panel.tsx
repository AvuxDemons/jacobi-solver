import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { getVariableName } from "@/lib/jacobi"
import { Settings } from "lucide-react"

export function SettingsPanel() {
    const {
        rows,
        initialGuess,
        maxIterations,
        tolerance,
        decimalPrecision,
        setInitialGuess,
        setMaxIterations,
        setTolerance,
        setDecimalPrecision
    } = useCalculatorStore()
    const { t } = useLanguageStore()

    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400">
                        <Settings className="h-4 w-4" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{t("settings.title")}</CardTitle>
                        <CardDescription>{t("settings.subtitle")}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Initial Guess */}
                <div className="space-y-2">
                    <Label className="text-sm font-medium">{t("settings.guess")}</Label>
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: rows }).map((_, index) => (
                            <div key={index} className="flex items-center gap-1">
                                <span className="text-xs text-muted-foreground">
                                    {getVariableName(index)}:
                                </span>
                                <Input
                                    type="number"
                                    value={initialGuess[index] || 0}
                                    onChange={(e) => {
                                        const num = parseFloat(e.target.value)
                                        setInitialGuess(index, isNaN(num) ? 0 : num)
                                    }}
                                    className="w-16 text-center text-sm"
                                    step="any"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Other Settings */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                        <Label htmlFor="maxIter" className="text-xs">
                            {t("settings.maxIter")}
                        </Label>
                        <Input
                            id="maxIter"
                            type="number"
                            min={1}
                            max={1000}
                            value={maxIterations}
                            onChange={(e) => setMaxIterations(parseInt(e.target.value) || 50)}
                            className="text-center text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tolerance" className="text-xs">
                            {t("settings.tolerance")}
                        </Label>
                        <Input
                            id="tolerance"
                            type="number"
                            step="0.0001"
                            min={0.0000001}
                            value={tolerance}
                            onChange={(e) => setTolerance(parseFloat(e.target.value) || 0.0001)}
                            className="text-center text-sm"
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="precision" className="text-xs">
                            {t("settings.precision")}
                        </Label>
                        <Input
                            id="precision"
                            type="number"
                            min={1}
                            max={15}
                            value={decimalPrecision}
                            onChange={(e) => setDecimalPrecision(parseInt(e.target.value) || 6)}
                            className="text-center text-sm"
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
