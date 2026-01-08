import { Outlet } from 'react-router-dom'
import { Header } from '@/components/calculator/header'
import { useLanguageStore } from '@/store/language-store'

export function Layout() {
    const { t } = useLanguageStore()

    return (
        <div className="relative min-h-screen bg-background text-foreground">
            <Header />
            <main>
                <Outlet />
            </main>
            <footer className="border-t py-8">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    <p>{t("footer.line1")}</p>
                    <p className="mt-1">{t("footer.line2")}</p>
                </div>
            </footer>
        </div>
    )
}
