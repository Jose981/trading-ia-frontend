import { motion } from 'framer-motion'
import { Layers2, Scale, TrendingDown, Loader2, AlertTriangle } from 'lucide-react'
import { useMarginAccount, useBorrowHistory, useInterestHistory, useMarginLiquidations } from '@/hooks/useMargin'
import './MarginPage.css'

function HealthBar({ level }: { level: number }) {
  const pct = Math.min(Math.max(((level - 1) / 4) * 100, 0), 100)
  const color = level >= 2.5 ? 'safe' : level >= 1.5 ? 'warning' : 'danger'
  return (
    <div className="margin-page__health-bar">
      <div className="margin-page__health-fill" style={{ width: `${pct}%` }} data-level={color} />
    </div>
  )
}

export function MarginPage() {
  const { data: account, isLoading: accountLoading } = useMarginAccount()
  const { data: borrows }   = useBorrowHistory()
  const { data: interests } = useInterestHistory()
  const { data: liquidations } = useMarginLiquidations()

  const marginLevel = account ? parseFloat(account.marginLevel) : null
  const netBtc      = account ? parseFloat(account.totalNetAssetOfBtc) : null
  const liabilityBtc = account ? parseFloat(account.totalLiabilityOfBtc) : null

  return (
    <div className="margin-page">
      {/* ── Account overview ── */}
      <div className="margin-page__overview">
        <div className="margin-page__card">
          <span className="margin-page__card-label">Margin Level</span>
          {accountLoading ? <Loader2 size={18} className="spin" /> : (
            <>
              <span className={`margin-page__margin-level ${marginLevel != null && marginLevel < 1.5 ? 'danger' : marginLevel != null && marginLevel < 2.5 ? 'warning' : 'safe'}`}>
                {marginLevel != null ? marginLevel.toFixed(2) : '—'}
              </span>
              {marginLevel != null && <HealthBar level={marginLevel} />}
            </>
          )}
        </div>

        <div className="margin-page__card">
          <span className="margin-page__card-label">Net Asset (BTC)</span>
          {accountLoading ? <Loader2 size={18} className="spin" /> : (
            <span className={`margin-page__metric-value ${netBtc != null && netBtc >= 0 ? 'positive' : 'negative'}`}>
              ₿ {netBtc != null ? netBtc.toFixed(6) : '—'}
            </span>
          )}
        </div>

        <div className="margin-page__card">
          <span className="margin-page__card-label">Deuda total (BTC)</span>
          {accountLoading ? <Loader2 size={18} className="spin" /> : (
            <span className="margin-page__metric-value negative">
              ₿ {liabilityBtc != null ? liabilityBtc.toFixed(6) : '—'}
            </span>
          )}
        </div>

        <div className="margin-page__card">
          <span className="margin-page__card-label">Trading habilitado</span>
          <span className={`margin-page__flag ${account?.tradeEnabled ? 'enabled' : 'disabled'}`}>
            {account?.tradeEnabled ? '✓ Activo' : '✗ Inactivo'}
          </span>
        </div>
      </div>

      {/* ── User assets ── */}
      {account && account.userAssets.length > 0 && (
        <section className="margin-page__section">
          <div className="margin-page__section-header">
            <Layers2 size={14} />
            <span>Activos de margen cruzado</span>
          </div>
          <div className="margin-page__table-wrapper">
            <table className="margin-page__table">
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Libre</th>
                  <th>Bloqueado</th>
                  <th>Prestado</th>
                  <th>Interés</th>
                  <th>Net Asset</th>
                </tr>
              </thead>
              <tbody>
                {account.userAssets
                  .filter((a) => parseFloat(a.netAsset) !== 0 || parseFloat(a.borrowed) !== 0)
                  .map((asset, i) => (
                    <motion.tr key={asset.asset} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
                      <td><span className="margin-page__asset">{asset.asset}</span></td>
                      <td className="mono">{parseFloat(asset.free).toFixed(6)}</td>
                      <td className="mono">{parseFloat(asset.locked).toFixed(6)}</td>
                      <td className="mono danger">{parseFloat(asset.borrowed).toFixed(6)}</td>
                      <td className="mono warning">{parseFloat(asset.interest).toFixed(8)}</td>
                      <td className={`mono ${parseFloat(asset.netAsset) >= 0 ? 'positive' : 'negative'}`}>
                        {parseFloat(asset.netAsset).toFixed(6)}
                      </td>
                    </motion.tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="margin-page__history-grid">
        {/* ── Borrow history ── */}
        <section className="margin-page__section">
          <div className="margin-page__section-header">
            <Scale size={14} />
            <span>Historial préstamos</span>
          </div>
          <div className="margin-page__list">
            {borrows?.rows?.length ? borrows.rows.slice(0, 8).map((b) => (
              <div key={b.txId} className="margin-page__list-row">
                <span className="margin-page__asset">{b.asset}</span>
                <span className="mono danger">+{b.principal}</span>
                <span className="margin-page__badge">{b.status}</span>
                <span className="muted">{new Date(b.timestamp).toLocaleDateString('es-ES')}</span>
              </div>
            )) : <div className="margin-page__empty">Sin préstamos recientes</div>}
          </div>
        </section>

        {/* ── Interest history ── */}
        <section className="margin-page__section">
          <div className="margin-page__section-header">
            <TrendingDown size={14} />
            <span>Historial intereses</span>
          </div>
          <div className="margin-page__list">
            {interests?.rows?.length ? interests.rows.slice(0, 8).map((r, i) => (
              <div key={i} className="margin-page__list-row">
                <span className="margin-page__asset">{r.asset}</span>
                <span className="mono warning">{r.interest}</span>
                <span className="muted">{(parseFloat(r.interestRate) * 100).toFixed(4)}% / día</span>
                <span className="muted">{new Date(r.timestamp).toLocaleDateString('es-ES')}</span>
              </div>
            )) : <div className="margin-page__empty">Sin intereses recientes</div>}
          </div>
        </section>

        {/* ── Liquidations ── */}
        {liquidations?.rows?.length ? (
          <section className="margin-page__section margin-page__section--danger">
            <div className="margin-page__section-header">
              <AlertTriangle size={14} />
              <span>Liquidaciones</span>
            </div>
            <div className="margin-page__list">
              {liquidations.rows.slice(0, 8).map((l) => (
                <div key={l.orderId} className="margin-page__list-row">
                  <span className="margin-page__asset">{l.symbol}</span>
                  <span className={`margin-page__badge ${l.side.toLowerCase()}`}>{l.side}</span>
                  <span className="mono">{l.executedQty} @ ${parseFloat(l.avgPrice).toFixed(2)}</span>
                  <span className="muted">{new Date(l.updatedTime).toLocaleDateString('es-ES')}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}
