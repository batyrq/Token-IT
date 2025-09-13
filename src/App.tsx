import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './app/page'
import Marketplace from './app/marketplace/page'
import CreateProject from './app/create-project/page'
import Portfolio from './app/portfolio/page'
import { WalletProviders } from './components/WalletProviders'
import { Toaster } from './components/ui/sonner'
import './app/globals.css'

export default function App() {
  return (
    <WalletProviders>
      <Router basename="/">
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/create-project" element={<CreateProject />} />
            <Route path="/portfolio" element={<Portfolio />} />
            {/* Catch-all route to redirect unmatched paths to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster />
        </div>
      </Router>
    </WalletProviders>
  )
}