import { motion } from 'framer-motion'
import { BarChart2, Loader2 } from 'lucide-react'
import { useAccountInfo, useAccountBalances, useAccountTrades, useOrderHistory } from '@/hooks/useAccount'
import './PortfolioPage.css'

export function PortfolioPage() {
  const { data: account,  isLoading: accLoading  } = useAccountInfo()
  const { data: balances, isLoading: balLoading  } = useAccountBalances()
  const { data: trades,   isLoading: tradeLoading } = useAccountTrades()
  const { data: history,  isLoading: hisLoading  } = useOrderHistory()

  const totalValue = balances?.reduce((sum, b) => sum + parseFloat(b.free) + parseFloat(b.locked), 0) ?? 0

  return (
    <div className="portfolio-page">
      {/* ── Account header ── */}
      <div className="portfolio-page__account-bar">
        {accLoading ? (
          <div className="portfolio-page__loading-row"><Loader2 size={16} className="spin" /><span>Cargando cuenta...</span></div>
        ) : account ? (
          <>
            <div className="portfolio-page__account-stat">
              <span className="portfolio-page__stat-label">Comisión Maker</span>
              <span className="portfolio-page__stat-value">{account.makerCommission / 100}%</span>
            </div>
            <div className="portfolio-page__account-stat">
              <span className="portfolio-page__stat-label">Comisión Taker</span>
              <span className="portfolio-page__stat-value">{account.takerCommission / 100}%</span>
            </div>
            <div className="portfolio-page__account-stat">
              <span className="portfolio-page__stat-label">Puede operar</span>
              <span className={`portfolio-page__bool ${account.canTrade ? 'yes' : 'no'}`}>
                {account.canTrade ? 'Sí' : 'No'}
              </span>
            </div>
            <div className="portfolio-page__account-stat">
              <span className="portfolio-page__stat-label">Puede depositar</span>
              <span className={`portfolio-page__bool ${account.canDeposit ? 'yes' : 'no'}`}>
                {account.canDeposit ? 'Sí' : 'No'}
              </span>
            </div>
            <div className="portfolio-page__account-stat">
              <span className="portfolio-page__stat-label">Tipo de cuenta</span>
              <span className="portfolio-page__stat-value">{account.accountType}</span>
            </div>
          </>
        ) : (
          <span className="portfolio-page__no-data">Sin datos de cuenta</span>
        )}
      </div>

      <div className="portfolio-page__grid">
        {/* ── Balances ── */}
        <section className="portfolio-page__section portfolio-page__section--balances">
          <div className="portfolio-page__section-header">
            <BarChart2 size={14} />
            <span>Saldos activos</span>
            {balLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="portfolio-page__balance-list">
            {balLoading ? (
              <div className="portfolio-page__empty">Cargando...</div>
            ) : balances?.length ? (
              balances.map((b, i) => {
                const total = parseFloat(b.free) + parseFloat(b.locked)
                const pct = totalValue > 0 ? (total / totalValue) * 100 : 0
                return (
                  <motion.div
                    key={b.asset}
                    className="portfolio-page__balance-row"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <span className="portfolio-page__asset">{b.asset}</span>
                    <div className="portfolio-page__balance-amounts">
                      <span className="portfolio-page__free mono">{parseFloat(b.free).toFixed(6)}</span>
                      {parseFloat(b.locked) > 0 && (
                        <span className="portfolio-page__locked mono">🔒 {parseFloat(b.locked).toFixed(6)}</span>
                      )}
                    </div>
                    <div className="portfolio-page__allocation">
                      <div className="portfolio-page__alloc-bar">
                        <div className="portfolio-page__alloc-fill" style={{ width: `${Math.min(pct, 100)}%` }} />
                      </div>
                      <span className="portfolio-page__alloc-pct">{pct.toFixed(1)}%</span>
                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="portfolio-page__empty">Sin saldos activos</div>
            )}
          </div>
        </section>

        {/* ── Order history ── */}
        <section className="portfolio-page__section">
          <div className="portfolio-page__section-header">
            <BarChart2 size={14} />
            <span>Historial de órdenes</span>
            {hisLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="portfolio-page__table-wrapper">
            {hisLoading ? (
              <div className="portfolio-page__empty">Cargando...</div>
            ) : (history as unknown[])?.length ? (
              <table className="portfolio-page__table">
                <thead>
                  <tr><th>Symbol</th><th>Tipo</th><th>Side</th><th>Qty</th><th>Price</th><th>Estado</th></tr>
                </thead>
                <tbody>
                  {(history as Array<{symbol:string;type:string;side:string;origQty:string;price:string;status:string}>).slice(0, 50).map((o, i) => (
                    <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}>
                      <td className="bold">{o.symbol}</td>
                      <td className="muted">{o.type}</td>
                      <td><span className={`portfolio-page__side-badge ${o.side.toLowerCase()}`}>{o.side}</span></td>
                      <td className="mono">{parseFloat(o.origQty).toFixed(4)}</td>
                      <td className="mono">${parseFloat(o.price || '0').toFixed(2)}</td>
                      <td><span className={`portfolio-page__status ${o.status.toLowerCase()}`}>{o.status}</span></td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="portfolio-page__empty">Sin historial de órdenes</div>
            )}
          </div>
        </section>

        {/* ── Trade history ── */}
        <section className="portfolio-page__section portfolio-page__section--wide">
          <div className="portfolio-page__section-header">
            <BarChart2 size={14} />
            <span>Historial de trades</span>
            {tradeLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="portfolio-page__table-wrapper">
            {tradeLoading ? (
              <div className="portfolio-page__empty">Cargando...</div>
            ) : (trades as unknown[])?.length ? (
              <table className="portfolio-page__table">
                <thead>
                  <tr><th>Symbol</th><th>Qty</th><th>Price</th><th>Comisión</th><th>Maker</th><th>Fecha</th></tr>
                </thead>
                <tbody>
                  {(trades as Array<{symbol:string;qty:string;price:string;commission:string;commissionAsset:string;isMaker:boolean;time:number}>).slice(0, 50).map((t, i) => (
                    <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}>
                      <td className="bold">{t.symbol}</td>
                      <td className="mono">{parseFloat(t.qty).toFixed(6)}</td>
                      <td className="mono">${parseFloat(t.price).toFixed(2)}</td>
                      <td className="mono muted">{t.commission} {t.commissionAsset}</td>
                      <td>{t.isMaker ? '✓' : '—'}</td>
                      <td className="muted">{new Date(t.time).toLocaleDateString('es-ES')}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="portfolio-page__empty">Sin historial de trades</div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
