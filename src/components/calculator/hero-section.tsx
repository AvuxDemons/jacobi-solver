import { ArrowDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguageStore } from "@/store/language-store"

export function HeroSection() {
    const { t } = useLanguageStore()

    const scrollToCalculator = () => {
        document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="relative overflow-hidden py-20 md:py-32">
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-500/5 dark:via-purple-500/5 dark:to-pink-500/5" />
                <div className="absolute left-1/4 top-1/4 h-96 w-96 animate-pulse rounded-full bg-blue-500/20 blur-3xl" />
                <div className="absolute right-1/4 bottom-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-500/20 blur-3xl" style={{ animationDelay: '1s' }} />
            </div>

            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/50 px-4 py-2 text-sm backdrop-blur-sm">
                        <Sparkles className="h-4 w-4 text-yellow-500" />
                        <span>{t("hero.badge")}</span>
                    </div>

                    <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            {t("hero.title1")}
                        </span>
                        <br />
                        <span className="text-foreground">{t("hero.title2")}</span>
                    </h1>

                    <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                        {t("hero.description")}
                    </p>

                    <div className="flex flex-col items-center gap-4">
                        <Button
                            size="lg"
                            onClick={scrollToCalculator}
                            className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                        >
                            {t("hero.cta")}
                            <ArrowDown className="h-4 w-4" />
                        </Button>

                        <div className="mt-8 grid grid-cols-1 gap-4 text-left md:grid-cols-3">
                            <FeatureCard
                                title={t("hero.feature1.title")}
                                description={t("hero.feature1.desc")}
                            />
                            <FeatureCard
                                title={t("hero.feature2.title")}
                                description={t("hero.feature2.desc")}
                            />
                            <FeatureCard
                                title={t("hero.feature3.title")}
                                description={t("hero.feature3.desc")}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
    return (
        <div className="rounded-lg border bg-background/50 p-4 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    )
}
