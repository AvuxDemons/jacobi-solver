import { DimensionInput } from "./dimension-input"
import { MatrixInput } from "./matrix-input"
import { SettingsPanel } from "./settings-panel"
import { SolveButton } from "./solve-button"
import { ResultsPanel } from "./results-panel"
import { IterationsTable } from "./iterations-table"
import { useLanguageStore } from "@/store/language-store"

export function Calculator() {
    const { t } = useLanguageStore()

    return (
        <section id="calculator" className="py-12">
            <div className="container mx-auto px-4">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                        {t("calc.title")}
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        {t("calc.subtitle")}
                    </p>
                </div>

                <div className="mx-auto max-w-4xl space-y-6">
                    {/* Input Section */}
                    <div className="grid gap-6 lg:grid-cols-2">
                        <DimensionInput />
                        <SettingsPanel />
                    </div>

                    <MatrixInput />

                    {/* Solve Button */}
                    <div className="py-4">
                        <SolveButton />
                    </div>

                    {/* Results Section */}
                    <ResultsPanel />

                    {/* Iterations Table */}
                    <IterationsTable />
                </div>
            </div>
        </section>
    )
}
