import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Loader2 } from 'lucide-react'
import { useOptionsPositions, useOptionsAccount, useOptionsMarkPrice } from '@/hooks/useMisc'
import './OptionsPage.css'

const SYMBOLS = ['BTC-240927-60000-C', 'BTC-240927-60000-P', 'ETH-240927-3000-C', 'ETH-240927-3000-P']

export function OptionsPage() {
  const [symbol, setSymbol] = useState(SYMBOLS[0])

  const { data: account,   isLoading: accLoading  } = useOptionsAccount()
  const { data: positions, isLoading: posLoading  } = useOptionsPositions()
  const { data: markPrice, isLoading: markLoading } = useOptionsMarkPrice(symbol)

  return (
    <div className="options-page">
      {/* ── Account summary ── */}
      <div className="options-page__summary">
        {accLoading ? (
          <div className="options-page__loading-row"><Loader2 size={16} className="spin" /><span>Cargando cuenta...</span></div>
        ) : account?.asset?.[0] ? (
          <>
            <div className="options-page__summary-card">
              <span className="options-page__card-label">Patrimonio</span>
              <span className="options-page__card-value">{parseFloat(account.asset[0].equity).toFixed(4)} USDT</span>
            </div>
            <div className="options-page__summary-card">
              <span className="options-page__card-label">Margen balance</span>
              <span className="options-page__card-value">{parseFloat(account.asset[0].marginBalance).toFixed(4)} USDT</span>
            </div>
            <div className="options-page__summary-card">
              <span className="options-page__card-label">Beneficio no realizado</span>
              <span className={`options-page__card-value ${parseFloat(account.asset[0].unrealizedPNL) >= 0 ? 'positive' : 'negative'}`}>
                {parseFloat(account.asset[0].unrealizedPNL).toFixed(4)} USDT
              </span>
            </div>
            <div className="options-page__summary-card">
              <span className="options-page__card-label">Margen mantenimiento</span>
              <span className="options-page__card-value">{parseFloat(account.asset[0].maintMargin).toFixed(4)} USDT</span>
            </div>
          </>
        ) : (
          <div className="options-page__no-account">Sin datos de cuenta de opciones</div>
        )}
      </div>

      <div className="options-page__grid">
        {/* ── Mark price / Greeks ── */}
        <section className="options-page__section">
          <div className="options-page__section-header">
            <Activity size={14} />
            <span>Mark Price & Greeks</span>
            {markLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="options-page__symbol-select">
            {SYMBOLS.map((s) => (
              <button
                key={s}
                className={`options-page__sym-btn${symbol === s ? ' active' : ''}`}
                onClick={() => setSymbol(s)}
              >
                {s}
              </button>
            ))}
          </div>
          {markPrice ? (
            <div className="options-page__greeks">
              <div className="options-page__greek-row">
                <span>Mark Price</span>
                <span className="options-page__greek-value mono">${parseFloat(markPrice.markPrice).toLocaleString('en-US')}</span>
              </div>
              <div className="options-page__greek-row">
                <span>Bid / Ask</span>
                <span className="options-page__greek-value mono">
                  {markPrice.bidIV} / {markPrice.askIV}
                </span>
              </div>
              <div className="options-page__greek-divider">Greeks</div>
              <div className="options-page__greek-row">
                <span>Δ Delta</span>
                <span className="options-page__greek-value mono greek-delta">{parseFloat(markPrice.delta).toFixed(4)}</span>
              </div>
              <div className="options-page__greek-row">
                <span>Θ Theta</span>
                <span className="options-page__greek-value mono greek-theta">{parseFloat(markPrice.theta).toFixed(4)}</span>
              </div>
              <div className="options-page__greek-row">
                <span>Γ Gamma</span>
                <span className="options-page__greek-value mono greek-gamma">{parseFloat(markPrice.gamma).toFixed(6)}</span>
              </div>
              <div className="options-page__greek-row">
                <span>V Vega</span>
                <span className="options-page__greek-value mono greek-vega">{parseFloat(markPrice.vega).toFixed(4)}</span>
              </div>
            </div>
          ) : !markLoading ? (
            <div className="options-page__empty">Sin datos para este símbolo</div>
          ) : null}
        </section>

        {/* ── Positions ── */}
        <section className="options-page__section">
          <div className="options-page__section-header">
            <Activity size={14} />
            <span>Posiciones activas</span>
            {posLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="options-page__pos-list">
            {posLoading ? (
              <div className="options-page__empty">Cargando...</div>
            ) : positions?.length ? (
              positions.map((pos, i) => (
                <motion.div
                  key={pos.symbol}
                  className="options-page__pos-row"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="options-page__pos-symbol">{pos.symbol}</div>
                  <div className="options-page__pos-details">
                    <span>Qty: <b className="mono">{pos.quantity}</b></span>
                    <span>Side: <span className={`options-page__side ${pos.side.toLowerCase()}`}>{pos.side}</span></span>
                    <span className={parseFloat(pos.unrealizedPNL) >= 0 ? 'positive' : 'negative'}>
                      PnL: {parseFloat(pos.unrealizedPNL).toFixed(4)}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="options-page__empty">Sin posiciones de opciones abiertas</div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
