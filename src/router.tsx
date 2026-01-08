import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { HomePage } from '@/pages/home'
import { CalculatorPage } from '@/pages/calculator'
import { ElearningPage } from '@/pages/elearning'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'calculator',
                element: <CalculatorPage />
            },
            {
                path: 'elearning',
                element: <ElearningPage />
            }
        ]
    }
])
