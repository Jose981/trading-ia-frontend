import { motion } from 'framer-motion'
import { ArrowLeftRight, Clock, Loader2 } from 'lucide-react'
import { useConvertHistory, useConvertPairs } from '@/hooks/useMisc'
import './ConvertPage.css'

export function ConvertPage() {
  const { data: history, isLoading: historyLoading } = useConvertHistory()
  const { data: pairs,   isLoading: pairsLoading }   = useConvertPairs()

  return (
    <div className="convert-page">
      <div className="convert-page__grid">
        {/* ── History ── */}
        <section className="convert-page__section convert-page__section--wide">
          <div className="convert-page__section-header">
            <ArrowLeftRight size={14} />
            <span>Historial de conversiones</span>
            {historyLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="convert-page__table-wrapper">
            {historyLoading ? (
              <div className="convert-page__empty">Cargando historial...</div>
            ) : history?.list?.length ? (
              <table className="convert-page__table">
                <thead>
                  <tr>
                    <th>Orden ID</th>
                    <th>De</th>
                    <th>A</th>
                    <th>Ratio</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {history.list.map((rec, i) => (
                    <motion.tr key={rec.quoteId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                      <td className="mono muted">{rec.orderId.slice(0, 10)}...</td>
                      <td>
                        <span className="convert-page__asset">{rec.fromAsset}</span>
                        <span className="convert-page__amount danger">-{rec.fromAmount}</span>
                      </td>
                      <td>
                        <span className="convert-page__asset">{rec.toAsset}</span>
                        <span className="convert-page__amount positive">+{rec.toAmount}</span>
                      </td>
                      <td className="mono">{parseFloat(rec.ratio).toFixed(6)}</td>
                      <td>
                        <span className={`convert-page__status ${rec.orderStatus.toLowerCase()}`}>
                          {rec.orderStatus}
                        </span>
                      </td>
                      <td className="muted">
                        <Clock size={10} />
                        {new Date(rec.createTime).toLocaleDateString('es-ES')}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="convert-page__empty">Sin historial de conversiones</div>
            )}
          </div>
        </section>

        {/* ── Available pairs ── */}
        <section className="convert-page__section">
          <div className="convert-page__section-header">
            <ArrowLeftRight size={14} />
            <span>Pares disponibles</span>
            {pairsLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="convert-page__pairs-list">
            {pairsLoading ? (
              <div className="convert-page__empty">Cargando...</div>
            ) : pairs?.slice(0, 30).map((p, i) => (
              <motion.div
                key={`${p.fromAsset}-${p.toAsset}-${i}`}
                className="convert-page__pair-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
              >
                <span className="convert-page__asset">{p.fromAsset}</span>
                <ArrowLeftRight size={10} color="var(--text-muted)" />
                <span className="convert-page__asset">{p.toAsset}</span>
                <span className="convert-page__pair-max muted">
                  max: {parseFloat(p.fromAssetMaxAmount).toLocaleString('en-US', { maximumFractionDigits: 4 })}
                </span>
              </motion.div>
            )) ?? <div className="convert-page__empty">Sin pares disponibles</div>}
          </div>
        </section>
      </div>
    </div>
  )
}
