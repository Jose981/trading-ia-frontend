import { motion } from 'framer-motion'
import {
  TrendingUp,
  Trophy,
  BarChart2,
  AlertTriangle,
  DollarSign,
  Percent,
  Activity,
  Shield,
} from 'lucide-react'
import { useTradingStore } from '@/stores/tradingStore'
import './StatsCards.css'

interface StatCard {
  label: string
  value: string
  sub?: string
  valueClass?: string
  accentClass?: string
  icon: React.ReactNode
}

export function StatsCards() {
  const { stats } = useTradingStore()

  const cards: StatCard[] = [
    {
      label: 'Balance',
      value: `$${stats.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      sub: `Equity $${stats.equity.toLocaleString('en-US', { minimumFractionDigits: 0 })}`,
      accentClass: 'accent-blue',
      icon: <DollarSign size={14} />,
    },
    {
      label: 'Daily P&L',
      value: `${stats.dailyPnl >= 0 ? '+' : ''}$${stats.dailyPnl.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      sub: `${stats.dailyPnlPercent >= 0 ? '+' : ''}${stats.dailyPnlPercent.toFixed(2)}% today`,
      valueClass: stats.dailyPnl >= 0 ? 'positive' : 'negative',
      accentClass: stats.dailyPnl >= 0 ? 'accent-success' : 'accent-danger',
      icon: <TrendingUp size={14} />,
    },
    {
      label: 'Total ROI',
      value: `${stats.totalRoi >= 0 ? '+' : ''}${stats.totalRoi.toFixed(2)}%`,
      valueClass: stats.totalRoi >= 0 ? 'positive' : 'negative',
      accentClass: 'accent-success',
      icon: <Percent size={14} />,
    },
    {
      label: 'Winrate',
      value: `${stats.winrate.toFixed(1)}%`,
      sub: `${stats.totalTrades} total trades`,
      valueClass: stats.winrate >= 60 ? 'positive' : stats.winrate >= 45 ? 'accent' : 'negative',
      accentClass: 'accent-success',
      icon: <Trophy size={14} />,
    },
    {
      label: 'Profit Factor',
      value: stats.profitFactor.toFixed(2),
      valueClass: stats.profitFactor >= 1.5 ? 'positive' : 'warning',
      accentClass: 'accent-blue',
      icon: <BarChart2 size={14} />,
    },
    {
      label: 'Sharpe Ratio',
      value: stats.sharpeRatio.toFixed(2),
      valueClass: stats.sharpeRatio >= 1.5 ? 'positive' : 'accent',
      accentClass: 'accent-blue',
      icon: <Activity size={14} />,
    },
    {
      label: 'Max Drawdown',
      value: `-${stats.maxDrawdown.toFixed(1)}%`,
      valueClass: stats.maxDrawdown > 15 ? 'negative' : 'warning',
      accentClass: stats.maxDrawdown > 15 ? 'accent-danger' : 'accent-warning',
      icon: <AlertTriangle size={14} />,
    },
    {
      label: 'Risk',
      value: `${stats.currentRisk.toFixed(1)}%`,
      sub: `${stats.openPositions} open positions`,
      valueClass: stats.currentRisk > 5 ? 'negative' : 'positive',
      accentClass: stats.currentRisk > 5 ? 'accent-danger' : 'accent-success',
      icon: <Shield size={14} />,
    },
  ]

  return (
    <div className="stats-cards">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          className={`stats-card${card.accentClass ? ` ${card.accentClass}` : ''}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.06, duration: 0.3 }}
        >
          <div className="stats-card__header">
            <span className="stats-card__label">{card.label}</span>
            <span className="stats-card__icon">{card.icon}</span>
          </div>
          <div className={`stats-card__value${card.valueClass ? ` ${card.valueClass}` : ''}`}>
            {card.value}
          </div>
          {card.sub && <div className="stats-card__sub">{card.sub}</div>}
        </motion.div>
      ))}
    </div>
  )
}
