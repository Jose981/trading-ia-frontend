import { motion } from 'framer-motion'
import { CandlestickChart, Loader2 } from 'lucide-react'
import { mockTrades } from '@/mock'
import { useOpenOrders } from '@/hooks/useAccount'
import './TradesTable.css'

export function TradesTable() {
  const { data: apiOrders, isLoading, isError } = useOpenOrders()

  // Si la API responde, muestra órdenes reales; si no, usa mock
  const usingApi = !isError && !isLoading && apiOrders !== undefined

  return (
    <div className="trades-table">
      <div className="trades-table__header">
        <div className="trades-table__title">
          <CandlestickChart size={14} />
          Open Orders
          {isLoading && <Loader2 size={12} className="spin" />}
        </div>
        <span className="trades-table__count">
          {usingApi ? apiOrders.length : mockTrades.length}
          {isError && <span className="trades-table__source">mock</span>}
          {usingApi && <span className="trades-table__source live">live</span>}
        </span>
      </div>

      <div className="trades-table__wrapper">
        {usingApi ? (
          // ── Vista de órdenes reales de la API ───────────────
          <table className="trades-table__table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Side</th>
                <th>Type</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Filled</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {apiOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="trades-table__empty">No open orders</td>
                </tr>
              ) : (
                apiOrders.map((order, index) => (
                  <motion.tr
                    key={order.orderId}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.25 }}
                  >
                    <td>
                      <span className="trades-table__asset-name">{order.symbol}</span>
                    </td>
                    <td>
                      <span className={`trades-table__direction ${order.side.toLowerCase()}`}>
                        {order.side}
                      </span>
                    </td>
                    <td className="trades-table__type">{order.type}</td>
                    <td className="trades-table__price">
                      {parseFloat(order.price) > 0
                        ? `$${parseFloat(order.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                        : 'Market'}
                    </td>
                    <td>{parseFloat(order.origQty).toFixed(4)}</td>
                    <td>{parseFloat(order.executedQty).toFixed(4)}</td>
                    <td>
                      <span className={`trades-table__status-badge ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="trades-table__time">
                      {new Date(order.time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        ) : (
          // ── Vista mock (fallback) ────────────────────────────
          <table className="trades-table__table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Entry</th>
                <th>Current</th>
                <th>Size</th>
                <th>ROI</th>
                <th>P&amp;L</th>
                <th>Stop Loss</th>
                <th>Take Profit</th>
                <th>Leverage</th>
              </tr>
            </thead>
            <tbody>
              {mockTrades.map((trade, index) => (
                <motion.tr
                  key={trade.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07, duration: 0.25 }}
                >
                  <td>
                    <div className="trades-table__asset">
                      <span className="trades-table__asset-name">{trade.asset}</span>
                      <span className={`trades-table__direction ${trade.direction.toLowerCase()}`}>
                        {trade.direction}
                      </span>
                    </div>
                  </td>
                  <td className="trades-table__price">
                    ${trade.entry.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="trades-table__price">
                    ${trade.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td>{trade.positionSize}</td>
                  <td className={`trades-table__roi ${trade.roi >= 0 ? 'positive' : 'negative'}`}>
                    {trade.roi >= 0 ? '+' : ''}{trade.roi.toFixed(2)}%
                  </td>
                  <td className={`trades-table__pnl ${trade.pnl >= 0 ? 'positive' : 'negative'}`}>
                    {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                  </td>
                  <td className="trades-table__sl">
                    ${trade.stopLoss.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="trades-table__tp">
                    ${trade.takeProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td>{trade.leverage}x</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
