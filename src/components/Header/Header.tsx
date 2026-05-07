import { motion } from 'framer-motion'
import { Activity, TrendingUp, ChevronDown, Play, Square, Wifi, WifiOff } from 'lucide-react'
import { useTradingStore } from '@/stores/tradingStore'
import { useSpotTicker } from '@/hooks/useMarket'
import type { Timeframe } from '@/types'
import './Header.css'

const TIMEFRAMES: Timeframe[] = ['5m', '15m', '1h', '4h', '1d']

export function Header() {
  const {
    ticker: mockTicker,
    botState,
    selectedTimeframe,
    selectedMarket,
    setTimeframe,
    startBot,
    stopBot,
  } = useTradingStore()

  // Datos reales del backend — fallback a mock si no hay conexión
  const { data: apiTicker, isSuccess, isError } = useSpotTicker(selectedMarket)

  const price    = apiTicker ? parseFloat(apiTicker.price)    : mockTicker.price
  const change24 = apiTicker ? parseFloat(apiTicker.change24h) : mockTicker.changePercent24h
  const symbol   = apiTicker ? apiTicker.symbol               : mockTicker.symbol
  const isRunning = botState.status === 'RUNNING'

  return (
    <header className="header">
      {/* ── Left: logo + par ── */}
      <div className="header__left">
        <div className="header__logo">
          <div className="header__logo-icon">
            <TrendingUp size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <span className="header__logo-text">Trading IA</span>
        </div>

        <div className="header__market-selector">
          <span className="header__market-symbol">{symbol}</span>
          <span className="header__market-price">
            ${price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          <span className={`header__market-change ${change24 >= 0 ? 'positive' : 'negative'}`}>
            {change24 >= 0 ? '+' : ''}{change24.toFixed(2)}%
          </span>
          <ChevronDown size={13} color="var(--text-muted)" />
        </div>

        {/* Indicador de conexión API */}
        <div className={`header__api-status ${isSuccess ? 'connected' : isError ? 'error' : 'connecting'}`}
             title={isSuccess ? 'API conectada' : isError ? 'API desconectada — usando mock' : 'Conectando...'}>
          {isError ? <WifiOff size={12} /> : <Wifi size={12} />}
          <span>{isSuccess ? 'Live' : isError ? 'Mock' : '...'}</span>
        </div>
      </div>

      {/* ── Right: timeframes + estado IA + bot ── */}
      <div className="header__right">
        <div className="header__timeframes">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              className={`header__tf-btn${selectedTimeframe === tf ? ' active' : ''}`}
              onClick={() => setTimeframe(tf)}
            >
              {tf}
            </button>
          ))}
        </div>

        <motion.div
          className={`header__status${isRunning ? ' ai-running' : ''}`}
          animate={isRunning ? { opacity: [1, 0.65, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className={`status-dot ${isRunning ? 'active' : 'offline'}`} />
          <Activity size={12} />
          AI {isRunning ? 'On' : 'Off'}
        </motion.div>

        {isRunning ? (
          <motion.button className="btn btn-danger" onClick={stopBot} whileTap={{ scale: 0.97 }}>
            <Square size={12} /> Stop
          </motion.button>
        ) : (
          <motion.button className="btn btn-success" onClick={startBot} whileTap={{ scale: 0.97 }}>
            <Play size={12} /> Start
          </motion.button>
        )}

        <div className="header__avatar">A</div>
      </div>
    </header>
  )
}
