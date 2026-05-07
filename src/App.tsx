import '@/styles/globals.css'
import { Header } from '@/components/Header/Header'
import { Sidebar } from '@/components/Sidebar/Sidebar'
import { TradingChart } from '@/components/TradingChart/TradingChart'
import { AiPanel } from '@/components/AiPanel/AiPanel'
import { StatsCards } from '@/components/StatsCards/StatsCards'
import { TradesTable } from '@/components/TradesTable/TradesTable'
import { ActivityFeed } from '@/components/ActivityFeed/ActivityFeed'
import { useUiStore } from '@/stores/uiStore'
import { FuturesPage } from '@/pages/Futures/FuturesPage'
import { ScannerPage } from '@/pages/Scanner/ScannerPage'
import { WalletPage } from '@/pages/Wallet/WalletPage'
import { MarginPage } from '@/pages/Margin/MarginPage'
import { EarnPage } from '@/pages/Earn/EarnPage'
import { PortfolioPage } from '@/pages/Portfolio/PortfolioPage'
import { AlgoPage } from '@/pages/Algo/AlgoPage'
import { ConvertPage } from '@/pages/Convert/ConvertPage'
import { OptionsPage } from '@/pages/Options/OptionsPage'
import { SettingsPage } from '@/pages/Settings/SettingsPage'

function DashboardLayout() {
  return (
    <div className="main-content">
      <div className="main-left">
        <StatsCards />
        <TradingChart />
        <TradesTable />
      </div>
      <div className="main-right">
        <AiPanel />
        <ActivityFeed />
      </div>
    </div>
  )
}

function PageRouter() {
  const { currentPage } = useUiStore()

  if (currentPage === 'dashboard' || currentPage === 'trading' || currentPage === 'ai-signals') {
    return <DashboardLayout />
  }

  const pages: Record<string, JSX.Element> = {
    futures:   <FuturesPage />,
    scanner:   <ScannerPage />,
    wallet:    <WalletPage />,
    margin:    <MarginPage />,
    earn:      <EarnPage />,
    portfolio: <PortfolioPage />,
    algo:      <AlgoPage />,
    convert:   <ConvertPage />,
    options:   <OptionsPage />,
    settings:  <SettingsPage />,
  }

  return (
    <div className="page-scroll">
      {pages[currentPage] ?? <DashboardLayout />}
    </div>
  )
}

export function App() {
  return (
    <div className="app-shell">
      <Header />
      <Sidebar />
      <main className="app-main">
        <PageRouter />
      </main>
    </div>
  )
}
