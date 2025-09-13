import './globals.css'
import { Inter } from 'next/font/google'
import { WalletProviders } from '../components/WalletProviders'
import { Toaster } from '../components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Tokenize Ideas',
  description: 'Platform for tokenizing projects and investing in them',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WalletProviders>
          {children}
          <Toaster />
        </WalletProviders>
      </body>
    </html>
  )
}