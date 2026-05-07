import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  CandlestickChart,
  BrainCircuit,
  Briefcase,
  TrendingUp,
  Wallet,
  Layers2,
  Coins,
  Radar,
  Bot,
  ArrowLeftRight,
  Sigma,
  Settings,
  ChevronRight,
} from 'lucide-react'
import { useUiStore, type PageId } from '@/stores/uiStore'
import './Sidebar.css'

interface NavItem {
  id: PageId
  label: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',  label: 'Dashboard',       icon: <LayoutDashboard size={18} /> },
  { id: 'trading',    label: 'Trading',          icon: <CandlestickChart size={18} /> },
  { id: 'ai-signals', label: 'AI Signals',       icon: <BrainCircuit size={18} /> },
  { id: 'portfolio',  label: 'Portfolio',        icon: <Briefcase size={18} /> },
  { id: 'futures',    label: 'Futures',          icon: <TrendingUp size={18} /> },
  { id: 'wallet',     label: 'Wallet',           icon: <Wallet size={18} /> },
  { id: 'margin',     label: 'Margin',           icon: <Layers2 size={18} /> },
  { id: 'earn',       label: 'Earn / Staking',   icon: <Coins size={18} /> },
  { id: 'scanner',    label: 'Market Scanner',   icon: <Radar size={18} /> },
  { id: 'algo',       label: 'Algo Trading',     icon: <Bot size={18} /> },
  { id: 'convert',    label: 'Convert',          icon: <ArrowLeftRight size={18} /> },
  { id: 'options',    label: 'Options',          icon: <Sigma size={18} /> },
]

export function Sidebar() {
  const [expanded, setExpanded] = useState(false)
  const { currentPage, navigateTo } = useUiStore()

  return (
    <aside className={`sidebar${expanded ? ' expanded' : ''}`}>
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item, index) => (
          <motion.button
            key={item.id}
            className={`sidebar__item${currentPage === item.id ? ' active' : ''}`}
            data-label={item.label}
            onClick={() => navigateTo(item.id)}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, duration: 0.25 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="sidebar__item-icon">{item.icon}</span>
            <span className="sidebar__item-label">{item.label}</span>
          </motion.button>
        ))}

        <div className="sidebar__divider" />

        <motion.button
          className={`sidebar__item${currentPage === 'settings' ? ' active' : ''}`}
          data-label="Settings"
          onClick={() => navigateTo('settings')}
          whileTap={{ scale: 0.97 }}
        >
          <span className="sidebar__item-icon"><Settings size={18} /></span>
          <span className="sidebar__item-label">Settings</span>
        </motion.button>
      </nav>

      {/* Toggle expand/collapse */}
      <button
        className="sidebar__toggle"
        onClick={() => setExpanded(!expanded)}
        title={expanded ? 'Collapse' : 'Expand'}
      >
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronRight size={14} />
        </motion.div>
      </button>
    </aside>
  )
}
