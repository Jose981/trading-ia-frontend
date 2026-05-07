import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Activity, Percent, BarChart2, Loader2 } from 'lucide-react'
import { useFuturesTicker, useFundingRate, useOpenInterest, useLongShortRatio } from '@/hooks/useFutures'
import { useKlines } from '@/hooks/useMarket'
import { TradingChart } from '@/components/TradingChart/TradingChart'
import './FuturesPage.css'

const FUTURES_PAIRS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'XRP/USDT']

function toApiSymbol(s: string) { return s.replace('/', '') }

interface MetricCardProps {
  label: string
  value: string
  sub?: string
  positive?: boolean
  icon?: React.ReactNode
  loading?: boolean
}

function MetricCard({ label, value, sub, positive, icon, loading }: MetricCardProps) {
  return (
    <motion.div
      className="futures-page__metric-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="futures-page__metric-header">
        {icon && <span className="futures-page__metric-icon">{icon}</span>}
        <span className="futures-page__metric-label">{label}</span>
      </div>
      {loading ? (
        <Loader2 size={18} className="spin" />
      ) : (
        <>
          <span className={`futures-page__metric-value${positive === true ? ' positive' : positive === false ? ' negative' : ''}`}>
            {value}
          </span>
          {sub && <span className="futures-page__metric-sub">{sub}</span>}
        </>
      )}
    </motion.div>
  )
}

export function FuturesPage() {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT')
  const apiSymbol = toApiSymbol(selectedPair)

  const { data: ticker, isLoading: tickerLoading } = useFuturesTicker(selectedPair)
  const { data: funding, isLoading: fundingLoading } = useFundingRate(selectedPair)
  const { data: oi, isLoading: oiLoading } = useOpenInterest(selectedPair)
  const { data: lsRatio, isLoading: lsLoading } = useLongShortRatio(selectedPair)
  const { data: klines } = useKlines(selectedPair, '1h', 120)

  const price    = ticker ? parseFloat(ticker.price) : null
  const change   = ticker ? parseFloat(ticker.change24h) : null
  const volume   = ticker ? parseFloat(ticker.volume) : null
  const fundRate = funding && funding.length > 0 ? parseFloat(funding[0].fundingRate) * 100 : null
  const openInt  = oi ? parseFloat(oi.openInterest) : null
  const longPct  = lsRatio ? parseFloat(lsRatio.longAccount) * 100 : null
  const shortPct = lsRatio ? parseFloat(lsRatio.shortAccount) * 100 : null

  return (
    <div className="futures-page">
      {/* ── Pair selector ── */}
      <div className="futures-page__pairs">
        {FUTURES_PAIRS.map((pair) => (
          <button
            key={pair}
            className={`futures-page__pair-btn${selectedPair === pair ? ' active' : ''}`}
            onClick={() => setSelectedPair(pair)}
          >
            {pair}
          </button>
        ))}
      </div>

      {/* ── Main metrics ── */}
      <div className="futures-page__metrics">
        <MetricCard
          label="Mark Price"
          value={price != null ? `$${price.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—'}
          positive={change != null ? change >= 0 : undefined}
          icon={<Activity size={14} />}
          loading={tickerLoading}
        />
        <MetricCard
          label="24h Change"
          value={change != null ? `${change >= 0 ? '+' : ''}${change.toFixed(2)}%` : '—'}
          positive={change != null ? change >= 0 : undefined}
          icon={change != null && change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          loading={tickerLoading}
        />
        <MetricCard
          label="24h Volume"
          value={volume != null ? `${volume.toLocaleString('en-US', { maximumFractionDigits: 0 })} USDT` : '—'}
          icon={<BarChart2 size={14} />}
          loading={tickerLoading}
        />
        <MetricCard
          label="Funding Rate"
          value={fundRate != null ? `${fundRate >= 0 ? '+' : ''}${fundRate.toFixed(4)}%` : '—'}
          sub={funding && funding.length > 0 ? new Date(funding[0].fundingTime).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) : undefined}
          positive={fundRate != null ? fundRate >= 0 : undefined}
          icon={<Percent size={14} />}
          loading={fundingLoading}
        />
        <MetricCard
          label="Open Interest"
          value={openInt != null ? `${openInt.toLocaleString('en-US', { maximumFractionDigits: 0 })}` : '—'}
          sub={`${apiSymbol}`}
          icon={<BarChart2 size={14} />}
          loading={oiLoading}
        />
        {longPct != null && shortPct != null ? (
          <div className="futures-page__ls-card">
            <span className="futures-page__metric-label">Long / Short Ratio</span>
            <div className="futures-page__ls-bar">
              <div className="futures-page__ls-long" style={{ width: `${longPct}%` }}>
                {longPct.toFixed(1)}% L
              </div>
              <div className="futures-page__ls-short" style={{ width: `${shortPct}%` }}>
                S {shortPct.toFixed(1)}%
              </div>
            </div>
          </div>
        ) : (
          <MetricCard
            label="Long / Short"
            value="—"
            loading={lsLoading}
          />
        )}
      </div>

      {/* ── Chart ── */}
      <div className="futures-page__chart-wrapper">
        <div className="futures-page__chart-header">
          <span className="futures-page__chart-title">{selectedPair} Perpetual</span>
          <span className="futures-page__chart-badge">USDS-M Futures</span>
        </div>
        <TradingChart candles={klines} height={380} />
      </div>
    </div>
  )
}
