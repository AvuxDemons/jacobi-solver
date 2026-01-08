import { Link } from 'react-router-dom'
import { BookOpen, CheckCircle, AlertTriangle, Calculator, ArrowRight, Lightbulb, Target, TrendingUp, Info, Repeat } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguageStore } from '@/store/language-store'
import 'katex/dist/katex.min.css'
import { BlockMath, InlineMath } from 'react-katex'

export function ElearningPage() {
    const { t } = useLanguageStore()

    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden py-16 md:py-24">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
                    <div className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
                </div>

                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-500 backdrop-blur-sm">
                            <BookOpen className="h-4 w-4" />
                            {t("learn.badge")}
                        </div>
                        <h1 className="mb-6 text-3xl font-bold tracking-tight md:text-5xl">
                            {t("learn.title")}
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            {t("learn.subtitle")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Table of Contents */}
            <section className="py-8 border-t bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <div className="rounded-2xl border bg-card p-6">
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-primary" />
                                {t("learn.tocTitle")}
                            </h3>
                            <div className="grid gap-2 md:grid-cols-2 text-sm">
                                <a href="#what-is" className="text-muted-foreground hover:text-primary transition-colors">1. {t("learn.whatTitle")}</a>
                                <a href="#formula" className="text-muted-foreground hover:text-primary transition-colors">2. {t("learn.formulaTitle")}</a>
                                <a href="#steps" className="text-muted-foreground hover:text-primary transition-colors">3. {t("learn.stepsTitle")}</a>
                                <a href="#example" className="text-muted-foreground hover:text-primary transition-colors">4. {t("learn.exampleTitle")}</a>
                                <a href="#error" className="text-muted-foreground hover:text-primary transition-colors">5. {t("learn.errorTitle")}</a>
                                <a href="#convergence" className="text-muted-foreground hover:text-primary transition-colors">6. {t("learn.convergenceTitle")}</a>
                                <a href="#comparison" className="text-muted-foreground hover:text-primary transition-colors">7. {t("learn.comparisonTitle")}</a>
                                <a href="#tips" className="text-muted-foreground hover:text-primary transition-colors">8. {t("learn.tipsTitle")}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What is Jacobi Method */}
            <section id="what-is" className="py-16 border-t scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-6 text-2xl font-bold md:text-3xl flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Lightbulb className="h-5 w-5" />
                            </span>
                            {t("learn.whatTitle")}
                        </h2>
                        <div className="space-y-4">
                            <p className="text-muted-foreground leading-relaxed">
                                {t("learn.whatDesc1")}
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                {t("learn.whatDesc2")}
                            </p>

                            {/* Key Characteristics */}
                            <div className="mt-6 rounded-xl border bg-blue-500/5 border-blue-500/20 p-6">
                                <h4 className="font-semibold mb-4 flex items-center gap-2 text-blue-500">
                                    <Info className="h-5 w-5" />
                                    {t("learn.keyCharTitle")}
                                </h4>
                                <ul className="space-y-2 text-muted-foreground">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                        {t("learn.keyChar1")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                        {t("learn.keyChar2")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                        {t("learn.keyChar3")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                        {t("learn.keyChar4")}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Basic Formula */}
            <section id="formula" className="py-16 border-t bg-muted/30 scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("learn.formulaTitle")}</h2>

                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-8">
                            <p className="mb-4 text-muted-foreground">{t("learn.formulaSystem")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="Ax = b" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.formulaMatrixExp")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 mt-4">
                                <BlockMath math="\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} = \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_n \end{bmatrix}" />
                            </div>
                        </div>

                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-8">
                            <p className="mb-4 text-muted-foreground">{t("learn.formulaIteration")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j \neq i} a_{ij} x_j^{(k)} \right)" />
                            </div>
                            <div className="mt-6 grid gap-4 md:grid-cols-2 text-sm">
                                <div className="rounded-lg bg-muted/50 p-4">
                                    <p><InlineMath math="x_i^{(k+1)}" /> = {t("learn.formulaVar1")}</p>
                                </div>
                                <div className="rounded-lg bg-muted/50 p-4">
                                    <p><InlineMath math="a_{ii}" /> = {t("learn.formulaVar2")}</p>
                                </div>
                                <div className="rounded-lg bg-muted/50 p-4">
                                    <p><InlineMath math="b_i" /> = {t("learn.formulaVar3")}</p>
                                </div>
                                <div className="rounded-lg bg-muted/50 p-4">
                                    <p><InlineMath math="a_{ij}" /> = {t("learn.formulaVar4")}</p>
                                </div>
                            </div>
                        </div>

                        {/* Expanded Formula */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8">
                            <p className="mb-4 font-medium">{t("learn.formulaExpanded")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 space-y-4">
                                <BlockMath math="x_1^{(k+1)} = \frac{b_1 - a_{12}x_2^{(k)} - a_{13}x_3^{(k)} - \cdots - a_{1n}x_n^{(k)}}{a_{11}}" />
                                <BlockMath math="x_2^{(k+1)} = \frac{b_2 - a_{21}x_1^{(k)} - a_{23}x_3^{(k)} - \cdots - a_{2n}x_n^{(k)}}{a_{22}}" />
                                <BlockMath math="\vdots" />
                                <BlockMath math="x_n^{(k+1)} = \frac{b_n - a_{n1}x_1^{(k)} - a_{n2}x_2^{(k)} - \cdots - a_{n,n-1}x_{n-1}^{(k)}}{a_{nn}}" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Step by Step */}
            <section id="steps" className="py-16 border-t scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("learn.stepsTitle")}</h2>

                        <div className="space-y-6">
                            {[1, 2, 3, 4, 5, 6].map((step) => (
                                <div key={step} className="flex gap-4 rounded-xl border bg-card p-6 transition-colors hover:border-primary/50">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                                        {step}
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="font-semibold mb-2">{t(`learn.step${step}Title` as any)}</h3>
                                        <p className="text-muted-foreground">{t(`learn.step${step}Desc` as any)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Example */}
            <section id="example" className="py-16 border-t bg-muted/30 scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("learn.exampleTitle")}</h2>

                        {/* Problem Statement */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <p className="mb-4 font-medium">{t("learn.exampleSystem")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 mb-6">
                                <BlockMath math="\begin{cases} 4x_1 + x_2 + x_3 = 7 \\ x_1 + 5x_2 + 2x_3 = 10 \\ 2x_1 + x_2 + 4x_3 = 8 \end{cases}" />
                            </div>

                            <p className="mb-4 font-medium">{t("learn.exampleMatrix")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="A = \begin{bmatrix} 4 & 1 & 1 \\ 1 & 5 & 2 \\ 2 & 1 & 4 \end{bmatrix}, \quad b = \begin{bmatrix} 7 \\ 10 \\ 8 \end{bmatrix}" />
                            </div>
                        </div>

                        {/* Check Diagonal Dominance */}
                        <div className="rounded-2xl border bg-green-500/5 border-green-500/20 p-6 md:p-8 mb-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2 text-green-500">
                                <CheckCircle className="h-5 w-5" />
                                {t("learn.exampleCheckDiag")}
                            </h4>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p>{t("learn.exampleRow1")}: |4| = 4 &gt; |1| + |1| = 2 ✓</p>
                                <p>{t("learn.exampleRow2")}: |5| = 5 &gt; |1| + |2| = 3 ✓</p>
                                <p>{t("learn.exampleRow3")}: |4| = 4 &gt; |2| + |1| = 3 ✓</p>
                                <p className="mt-4 font-medium text-green-500">{t("learn.exampleDiagResult")}</p>
                            </div>
                        </div>

                        {/* Rewrite Equations */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <p className="mb-4 font-medium">{t("learn.exampleRewrite")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="\begin{aligned} x_1 &= \frac{7 - x_2 - x_3}{4} \\ x_2 &= \frac{10 - x_1 - 2x_3}{5} \\ x_3 &= \frac{8 - 2x_1 - x_2}{4} \end{aligned}" />
                            </div>
                        </div>

                        {/* Iteration 0 */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <Repeat className="h-5 w-5 text-primary" />
                                {t("learn.exampleIter0")}
                            </h4>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="x^{(0)} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}" />
                            </div>
                        </div>

                        {/* Iteration 1 */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <Repeat className="h-5 w-5 text-primary" />
                                {t("learn.exampleIter1Title")}
                            </h4>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 space-y-4">
                                <BlockMath math="x_1^{(1)} = \frac{7 - (0) - (0)}{4} = \frac{7}{4} = 1.7500" />
                                <BlockMath math="x_2^{(1)} = \frac{10 - (0) - 2(0)}{5} = \frac{10}{5} = 2.0000" />
                                <BlockMath math="x_3^{(1)} = \frac{8 - 2(0) - (0)}{4} = \frac{8}{4} = 2.0000" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.exampleResult")}: <InlineMath math="x^{(1)} = [1.7500, 2.0000, 2.0000]" /></p>
                        </div>

                        {/* Iteration 2 */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <Repeat className="h-5 w-5 text-primary" />
                                {t("learn.exampleIter2Title")}
                            </h4>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 space-y-4">
                                <BlockMath math="x_1^{(2)} = \frac{7 - (2.0000) - (2.0000)}{4} = \frac{3}{4} = 0.7500" />
                                <BlockMath math="x_2^{(2)} = \frac{10 - (1.7500) - 2(2.0000)}{5} = \frac{4.25}{5} = 0.8500" />
                                <BlockMath math="x_3^{(2)} = \frac{8 - 2(1.7500) - (2.0000)}{4} = \frac{2.5}{4} = 0.6250" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.exampleResult")}: <InlineMath math="x^{(2)} = [0.7500, 0.8500, 0.6250]" /></p>
                        </div>

                        {/* Iteration 3 */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <Repeat className="h-5 w-5 text-primary" />
                                {t("learn.exampleIter3Title")}
                            </h4>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 space-y-4">
                                <BlockMath math="x_1^{(3)} = \frac{7 - (0.8500) - (0.6250)}{4} = \frac{5.525}{4} = 1.3813" />
                                <BlockMath math="x_2^{(3)} = \frac{10 - (0.7500) - 2(0.6250)}{5} = \frac{8.00}{5} = 1.6000" />
                                <BlockMath math="x_3^{(3)} = \frac{8 - 2(0.7500) - (0.8500)}{4} = \frac{5.65}{4} = 1.4125" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.exampleResult")}: <InlineMath math="x^{(3)} = [1.3813, 1.6000, 1.4125]" /></p>
                        </div>

                        {/* Convergence Table */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8">
                            <h4 className="font-semibold mb-4">{t("learn.exampleTableTitle")}</h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="py-3 px-4 text-left font-medium">k</th>
                                            <th className="py-3 px-4 text-left font-medium"><InlineMath math="x_1^{(k)}" /></th>
                                            <th className="py-3 px-4 text-left font-medium"><InlineMath math="x_2^{(k)}" /></th>
                                            <th className="py-3 px-4 text-left font-medium"><InlineMath math="x_3^{(k)}" /></th>
                                            <th className="py-3 px-4 text-left font-medium">{t("learn.exampleMaxError")}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-muted-foreground">
                                        <tr className="border-b"><td className="py-3 px-4">0</td><td className="py-3 px-4">0.0000</td><td className="py-3 px-4">0.0000</td><td className="py-3 px-4">0.0000</td><td className="py-3 px-4">-</td></tr>
                                        <tr className="border-b"><td className="py-3 px-4">1</td><td className="py-3 px-4">1.7500</td><td className="py-3 px-4">2.0000</td><td className="py-3 px-4">2.0000</td><td className="py-3 px-4">2.0000</td></tr>
                                        <tr className="border-b"><td className="py-3 px-4">2</td><td className="py-3 px-4">0.7500</td><td className="py-3 px-4">0.8500</td><td className="py-3 px-4">0.6250</td><td className="py-3 px-4">1.3750</td></tr>
                                        <tr className="border-b"><td className="py-3 px-4">3</td><td className="py-3 px-4">1.3813</td><td className="py-3 px-4">1.6000</td><td className="py-3 px-4">1.4125</td><td className="py-3 px-4">0.7875</td></tr>
                                        <tr className="border-b"><td className="py-3 px-4">...</td><td className="py-3 px-4">...</td><td className="py-3 px-4">...</td><td className="py-3 px-4">...</td><td className="py-3 px-4">...</td></tr>
                                        <tr className="bg-green-500/10"><td className="py-3 px-4 font-medium">∞</td><td className="py-3 px-4 font-medium">1.0000</td><td className="py-3 px-4 font-medium">1.0000</td><td className="py-3 px-4 font-medium">1.0000</td><td className="py-3 px-4 font-medium">0</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.exampleFinalSolution")}: <InlineMath math="x = [1, 1, 1]" /></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Error Calculation */}
            <section id="error" className="py-16 border-t scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Target className="h-5 w-5" />
                            </span>
                            {t("learn.errorTitle")}
                        </h2>

                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <p className="mb-4 text-muted-foreground">{t("learn.errorDesc")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="e_i^{(k)} = |x_i^{(k)} - x_i^{(k-1)}|" />
                            </div>
                        </div>

                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <p className="mb-4 font-medium">{t("learn.errorMax")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="e_{max}^{(k)} = \max_{i} |x_i^{(k)} - x_i^{(k-1)}|" />
                            </div>
                        </div>

                        <div className="rounded-2xl border bg-card p-6 md:p-8">
                            <p className="mb-4 font-medium">{t("learn.errorStop")}</p>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6">
                                <BlockMath math="e_{max}^{(k)} < \epsilon" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{t("learn.errorTolerance")}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Convergence */}
            <section id="convergence" className="py-16 border-t bg-muted/30 scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("learn.convergenceTitle")}</h2>

                        <div className="grid gap-6 md:grid-cols-2 mb-8">
                            <div className="rounded-2xl border bg-green-500/5 border-green-500/20 p-6">
                                <div className="mb-4 flex items-center gap-2 text-green-500">
                                    <CheckCircle className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.convergenceGood")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm mb-4">{t("learn.convergenceGoodDesc")}</p>
                                <div className="overflow-x-auto rounded-lg bg-muted/50 p-3">
                                    <BlockMath math="|a_{ii}| > \sum_{j \neq i} |a_{ij}|" />
                                </div>
                            </div>

                            <div className="rounded-2xl border bg-yellow-500/5 border-yellow-500/20 p-6">
                                <div className="mb-4 flex items-center gap-2 text-yellow-500">
                                    <AlertTriangle className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.convergenceWarn")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{t("learn.convergenceWarnDesc")}</p>
                            </div>
                        </div>

                        {/* Example of Diagonal Dominance Check */}
                        <div className="rounded-2xl border bg-card p-6 md:p-8">
                            <h4 className="font-semibold mb-4">{t("learn.convergenceExample")}</h4>
                            <div className="overflow-x-auto rounded-xl bg-muted/50 p-4 md:p-6 mb-4">
                                <BlockMath math="A = \begin{bmatrix} 10 & 2 & 1 \\ 1 & 8 & -3 \\ 2 & -1 & 6 \end{bmatrix}" />
                            </div>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p>{t("learn.exampleRow1")}: |10| = 10 &gt; |2| + |1| = 3 ✓</p>
                                <p>{t("learn.exampleRow2")}: |8| = 8 &gt; |1| + |-3| = 4 ✓</p>
                                <p>{t("learn.exampleRow3")}: |6| = 6 &gt; |2| + |-1| = 3 ✓</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison with Gauss-Seidel */}
            <section id="comparison" className="py-16 border-t scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <TrendingUp className="h-5 w-5" />
                            </span>
                            {t("learn.comparisonTitle")}
                        </h2>

                        <div className="rounded-2xl border bg-card p-6 md:p-8 mb-6">
                            <p className="text-muted-foreground mb-6">{t("learn.comparisonDesc")}</p>

                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="rounded-xl border p-6">
                                    <h4 className="font-semibold mb-4 text-primary">{t("learn.comparisonJacobi")}</h4>
                                    <div className="overflow-x-auto rounded-lg bg-muted/50 p-3 mb-4">
                                        <BlockMath math="x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j \neq i} a_{ij} x_j^{(k)} \right)" />
                                    </div>
                                    <p className="text-sm text-muted-foreground">{t("learn.comparisonJacobiDesc")}</p>
                                </div>

                                <div className="rounded-xl border p-6">
                                    <h4 className="font-semibold mb-4 text-purple-500">{t("learn.comparisonGS")}</h4>
                                    <div className="overflow-x-auto rounded-lg bg-muted/50 p-3 mb-4">
                                        <BlockMath math="x_i^{(k+1)} = \frac{1}{a_{ii}} \left( b_i - \sum_{j<i} a_{ij} x_j^{(k+1)} - \sum_{j>i} a_{ij} x_j^{(k)} \right)" />
                                    </div>
                                    <p className="text-sm text-muted-foreground">{t("learn.comparisonGSDesc")}</p>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm rounded-xl border overflow-hidden">
                                <thead className="bg-muted">
                                    <tr>
                                        <th className="py-3 px-4 text-left font-medium">{t("learn.comparisonAspect")}</th>
                                        <th className="py-3 px-4 text-left font-medium text-primary">Jacobi</th>
                                        <th className="py-3 px-4 text-left font-medium text-purple-500">Gauss-Seidel</th>
                                    </tr>
                                </thead>
                                <tbody className="text-muted-foreground">
                                    <tr className="border-t"><td className="py-3 px-4">{t("learn.comparisonSpeed")}</td><td className="py-3 px-4">{t("learn.comparisonSlower")}</td><td className="py-3 px-4">{t("learn.comparisonFaster")}</td></tr>
                                    <tr className="border-t"><td className="py-3 px-4">{t("learn.comparisonParallel")}</td><td className="py-3 px-4 text-green-500">✓ {t("learn.comparisonYes")}</td><td className="py-3 px-4 text-red-500">✗ {t("learn.comparisonNo")}</td></tr>
                                    <tr className="border-t"><td className="py-3 px-4">{t("learn.comparisonMemory")}</td><td className="py-3 px-4">{t("learn.comparisonMoreMem")}</td><td className="py-3 px-4">{t("learn.comparisonLessMem")}</td></tr>
                                    <tr className="border-t"><td className="py-3 px-4">{t("learn.comparisonSimple")}</td><td className="py-3 px-4">{t("learn.comparisonSimpler")}</td><td className="py-3 px-4">{t("learn.comparisonComplex")}</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tips */}
            <section id="tips" className="py-16 border-t bg-muted/30 scroll-mt-20">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("learn.tipsTitle")}</h2>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="rounded-2xl border bg-card p-6">
                                <div className="mb-4 flex items-center gap-2 text-blue-500">
                                    <Lightbulb className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.tip1Title")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{t("learn.tip1Desc")}</p>
                            </div>

                            <div className="rounded-2xl border bg-card p-6">
                                <div className="mb-4 flex items-center gap-2 text-green-500">
                                    <CheckCircle className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.tip2Title")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{t("learn.tip2Desc")}</p>
                            </div>

                            <div className="rounded-2xl border bg-card p-6">
                                <div className="mb-4 flex items-center gap-2 text-purple-500">
                                    <Target className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.tip3Title")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{t("learn.tip3Desc")}</p>
                            </div>

                            <div className="rounded-2xl border bg-card p-6">
                                <div className="mb-4 flex items-center gap-2 text-orange-500">
                                    <AlertTriangle className="h-5 w-5" />
                                    <span className="font-semibold">{t("learn.tip4Title")}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{t("learn.tip4Desc")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 border-t">
                <div className="container mx-auto px-4">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                            <Calculator className="h-8 w-8" />
                        </div>
                        <h2 className="mb-4 text-2xl font-bold md:text-3xl">{t("learn.ctaTitle")}</h2>
                        <p className="mb-8 text-muted-foreground">{t("learn.ctaDesc")}</p>
                        <Button asChild size="lg" className="group gap-2 rounded-full px-8">
                            <Link to="/calculator">
                                {t("learn.ctaButton")}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
