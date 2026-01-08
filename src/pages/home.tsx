import { Link } from 'react-router-dom'
import { Calculator, BookOpen, Sparkles, ArrowRight, Zap, GraduationCap, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguageStore } from '@/store/language-store'

export function HomePage() {
    const { t } = useLanguageStore()

    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 md:py-32">
                {/* Background Effects */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
                </div>

                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary backdrop-blur-sm">
                            <Sparkles className="h-4 w-4" />
                            {t("home.badge")}
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                {t("home.title1")}
                            </span>
                            <br />
                            <span className="text-foreground">{t("home.title2")}</span>
                        </h1>

                        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
                            {t("home.description")}
                        </p>

                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button asChild size="lg" className="group gap-2 rounded-full px-8">
                                <Link to="/calculator">
                                    <Calculator className="h-5 w-5" />
                                    {t("home.ctaCalculator")}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="gap-2 rounded-full px-8">
                                <Link to="/elearning">
                                    <BookOpen className="h-5 w-5" />
                                    {t("home.ctaLearn")}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 border-t">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t("home.featuresTitle")}</h2>
                        <p className="text-muted-foreground">{t("home.featuresSubtitle")}</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {/* Feature 1 */}
                        <div className="group relative rounded-2xl border bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                            <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                                <Calculator className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold">{t("home.feature1Title")}</h3>
                            <p className="text-muted-foreground">{t("home.feature1Desc")}</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="group relative rounded-2xl border bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                            <div className="mb-4 inline-flex rounded-xl bg-purple-500/10 p-3 text-purple-500">
                                <GraduationCap className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold">{t("home.feature2Title")}</h3>
                            <p className="text-muted-foreground">{t("home.feature2Desc")}</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="group relative rounded-2xl border bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                            <div className="mb-4 inline-flex rounded-xl bg-pink-500/10 p-3 text-pink-500">
                                <Globe className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold">{t("home.feature3Title")}</h3>
                            <p className="text-muted-foreground">{t("home.feature3Desc")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 border-t bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t("home.howTitle")}</h2>
                        <p className="text-muted-foreground">{t("home.howSubtitle")}</p>
                    </div>

                    <div className="mx-auto max-w-4xl">
                        <div className="grid gap-8 md:grid-cols-3">
                            {/* Step 1 */}
                            <div className="relative text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                                    1
                                </div>
                                <h3 className="mb-2 font-semibold">{t("home.step1Title")}</h3>
                                <p className="text-sm text-muted-foreground">{t("home.step1Desc")}</p>
                            </div>

                            {/* Step 2 */}
                            <div className="relative text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                                    2
                                </div>
                                <h3 className="mb-2 font-semibold">{t("home.step2Title")}</h3>
                                <p className="text-sm text-muted-foreground">{t("home.step2Desc")}</p>
                            </div>

                            {/* Step 3 */}
                            <div className="relative text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                                    3
                                </div>
                                <h3 className="mb-2 font-semibold">{t("home.step3Title")}</h3>
                                <p className="text-sm text-muted-foreground">{t("home.step3Desc")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 border-t">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                            <Zap className="h-8 w-8" />
                        </div>
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t("home.ctaTitle")}</h2>
                        <p className="mb-8 text-lg text-muted-foreground">{t("home.ctaSubtitle")}</p>
                        <Button asChild size="lg" className="group gap-2 rounded-full px-8">
                            <Link to="/calculator">
                                {t("home.ctaButton")}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
