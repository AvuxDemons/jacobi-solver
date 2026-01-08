import { Button } from "@/components/ui/button"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { Calculator, RotateCcw, Loader2 } from "lucide-react"

export function SolveButton() {
    const { solve, reset, isCalculating } = useCalculatorStore()
    const { t } = useLanguageStore()

    return (
        <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
                size="lg"
                onClick={solve}
                disabled={isCalculating}
                className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
            >
                {isCalculating ? (
                    <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {t("solve.calculating")}
                    </>
                ) : (
                    <>
                        <Calculator className="h-5 w-5" />
                        {t("solve.button")}
                    </>
                )}
            </Button>
            <Button
                size="lg"
                variant="outline"
                onClick={reset}
                disabled={isCalculating}
                className="gap-2"
            >
                <RotateCcw className="h-4 w-4" />
                {t("solve.reset")}
            </Button>
        </div>
    )
}
