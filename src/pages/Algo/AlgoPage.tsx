import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Loader2, ChevronDown, ChevronUp } from 'lucide-react'
import { useAlgoFuturesOrders, useAlgoFuturesHistory, useAlgoSpotOrders, useAlgoSpotHistory, useAlgoFuturesSubOrders } from '@/hooks/useAlgo'
import type { AlgoOrder } from '@/api/algo'
import './AlgoPage.css'

function ProgressBar({ executed, total }: { executed: string; total: string }) {
  const pct = parseFloat(total) > 0 ? (parseFloat(executed) / parseFloat(total)) * 100 : 0
  return (
    <div className="algo-page__progress">
      <div className="algo-page__progress-fill" style={{ width: `${pct}%` }} />
      <span className="algo-page__progress-label">{pct.toFixed(0)}%</span>
    </div>
  )
}

function AlgoOrderRow({ order }: { order: AlgoOrder }) {
  const [expanded, setExpanded] = useState(false)
  const { data: subOrders } = useAlgoFuturesSubOrders(expanded ? order.algoId : '')

  return (
    <>
      <motion.tr
        className="algo-page__row"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setExpanded(!expanded)}
        style={{ cursor: 'pointer' }}
      >
        <td>
          <div className="algo-page__symbol">
            <span className="algo-page__symbol-name">{order.symbol}</span>
            <span className={`algo-page__side-badge ${order.side.toLowerCase()}`}>{order.side}</span>
          </div>
        </td>
        <td><span className="algo-page__type-badge">{order.algoType}</span></td>
        <td className="mono">{parseFloat(order.totalQty).toFixed(4)}</td>
        <td>
          <ProgressBar executed={order.executedQty} total={order.totalQty} />
        </td>
        <td className="mono">${parseFloat(order.avgPrice || '0').toFixed(2)}</td>
        <td><span className={`algo-page__status ${order.algoStatus.toLowerCase()}`}>{order.algoStatus}</span></td>
        <td className="muted">{new Date(order.bookTime).toLocaleDateString('es-ES')}</td>
        <td>{expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}</td>
      </motion.tr>
      {expanded && subOrders?.subOrders?.map((sub, i) => (
        <motion.tr key={sub.orderId} className="algo-page__sub-row" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
          <td colSpan={2} className="algo-page__sub-label">↳ Sub-orden #{i + 1}</td>
          <td className="mono">{parseFloat(sub.executedQty).toFixed(4)}</td>
          <td>{sub.orderStatus}</td>
          <td className="mono">${parseFloat(sub.avgPrice || '0').toFixed(2)}</td>
          <td><span className={`algo-page__side-badge ${sub.side.toLowerCase()}`}>{sub.side}</span></td>
          <td className="muted">{new Date(sub.bookTime).toLocaleDateString('es-ES')}</td>
          <td />
        </motion.tr>
      ))}
    </>
  )
}

export function AlgoPage() {
  const [activeTab, setActiveTab] = useState<'futures' | 'spot'>('futures')
  const [showHistory, setShowHistory] = useState(false)

  const { data: futuresOrders,  isLoading: fuOrdLoading  } = useAlgoFuturesOrders()
  const { data: futuresHistory, isLoading: fuHisLoading  } = useAlgoFuturesHistory()
  const { data: spotOrders,     isLoading: spOrdLoading  } = useAlgoSpotOrders()
  const { data: spotHistory,    isLoading: spHisLoading  } = useAlgoSpotHistory()

  const isLoading = activeTab === 'futures' ? (showHistory ? fuHisLoading : fuOrdLoading) : (showHistory ? spHisLoading : spOrdLoading)
  const orders = activeTab === 'futures'
    ? (showHistory ? futuresHistory?.orders : futuresOrders?.orders)
    : (showHistory ? spotHistory?.orders : spotOrders?.orders)

  return (
    <div className="algo-page">
      {/* ── Tabs ── */}
      <div className="algo-page__tabs">
        <button className={`algo-page__tab${activeTab === 'futures' ? ' active' : ''}`} onClick={() => setActiveTab('futures')}>
          <Bot size={14} /> Futures Algo
        </button>
        <button className={`algo-page__tab${activeTab === 'spot' ? ' active' : ''}`} onClick={() => setActiveTab('spot')}>
          <Bot size={14} /> Spot Algo
        </button>
        <div className="algo-page__tab-spacer" />
        <label className="algo-page__toggle">
          <input type="checkbox" checked={showHistory} onChange={() => setShowHistory(!showHistory)} />
          <span>Historial</span>
        </label>
      </div>

      {/* ── Orders table ── */}
      <div className="algo-page__table-wrapper">
        {isLoading ? (
          <div className="algo-page__loading"><Loader2 size={28} className="spin" /><span>Cargando órdenes...</span></div>
        ) : (
          <table className="algo-page__table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Tipo</th>
                <th>Qty Total</th>
                <th>Progreso</th>
                <th>Avg Price</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders?.length ? (
                orders.map((order) => <AlgoOrderRow key={order.algoId} order={order} />)
              ) : (
                <tr>
                  <td colSpan={8} className="algo-page__empty">
                    Sin órdenes algo {showHistory ? 'en historial' : 'activas'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
