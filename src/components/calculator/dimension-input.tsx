import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useCalculatorStore } from "@/store/calculator-store"
import { useLanguageStore } from "@/store/language-store"
import { Grid3X3 } from "lucide-react"

export function DimensionInput() {
    const { rows, setDimensions } = useCalculatorStore()
    const { t } = useLanguageStore()

    const handleDimensionChange = (value: string) => {
        const num = parseInt(value, 10)
        if (!isNaN(num)) {
            setDimensions(num, num)
        }
    }

    return (
        <Card>
            <CardHeader className="pb-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        <Grid3X3 className="h-4 w-4" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{t("dim.title")}</CardTitle>
                        <CardDescription>{t("dim.subtitle")}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <Label htmlFor="dimension" className="whitespace-nowrap">
                        {t("dim.label")}
                    </Label>
                    <Input
                        id="dimension"
                        type="number"
                        min={2}
                        max={10}
                        value={rows}
                        onChange={(e) => handleDimensionChange(e.target.value)}
                        className="w-20 text-center"
                    />
                    <Badge variant="secondary" className="whitespace-nowrap">
                        {rows} {t("dim.info", { n: rows })}
                    </Badge>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                    {t("dim.hint")}
                </p>
            </CardContent>
        </Card>
    )
}
