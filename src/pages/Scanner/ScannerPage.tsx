import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, TrendingUp, TrendingDown, Loader2, RefreshCw } from 'lucide-react'
import { useAllTickers } from '@/hooks/useMarket'
import type { SpotTickerResponse } from '@/api/spotMarket'
import './ScannerPage.css'

type SortKey = 'symbol' | 'price' | 'change24h' | 'volume'

function sortTickers(tickers: SpotTickerResponse[], key: SortKey, asc: boolean) {
  return [...tickers].sort((a, b) => {
    let av = 0, bv = 0
    if (key === 'symbol') {
      return asc ? a.symbol.localeCompare(b.symbol) : b.symbol.localeCompare(a.symbol)
    }
    if (key === 'price')    { av = parseFloat(a.price);    bv = parseFloat(b.price) }
    if (key === 'change24h'){ av = parseFloat(a.change24h); bv = parseFloat(b.change24h) }
    if (key === 'volume')   { av = parseFloat(a.volume);   bv = parseFloat(b.volume) }
    return asc ? av - bv : bv - av
  })
}

export function ScannerPage() {
  const { data: tickers, isLoading, isFetching, refetch, dataUpdatedAt } = useAllTickers()
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('volume')
  const [sortAsc, setSortAsc] = useState(false)

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc((v) => !v)
    else { setSortKey(key); setSortAsc(false) }
  }

  const filtered = tickers
    ? sortTickers(
        tickers.filter((t) =>
          t.symbol.toLowerCase().includes(search.toLowerCase())
        ),
        sortKey,
        sortAsc
      )
    : []

  const updatedAt = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString('es-ES') : '—'

  return (
    <div className="scanner-page">
      {/* ── Toolbar ── */}
      <div className="scanner-page__toolbar">
        <h2 className="scanner-page__title">Market Scanner</h2>
        <div className="scanner-page__search">
          <Search size={14} />
          <input
            type="text"
            placeholder="Filtrar par (BTC, ETH...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="scanner-page__search-input"
          />
        </div>
        <div className="scanner-page__meta">
          {isFetching && <Loader2 size={13} className="spin" />}
          <span className="scanner-page__updated">Actualizado: {updatedAt}</span>
          <button className="scanner-page__refresh-btn" onClick={() => refetch()} title="Actualizar">
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="scanner-page__table-wrapper">
        {isLoading ? (
          <div className="scanner-page__loading">
            <Loader2 size={28} className="spin" />
            <span>Cargando tickers...</span>
          </div>
        ) : (
          <table className="scanner-page__table">
            <thead>
              <tr>
                {(['symbol', 'price', 'change24h', 'volume'] as SortKey[]).map((key) => (
                  <th
                    key={key}
                    className={`scanner-page__th sortable${sortKey === key ? ' active' : ''}`}
                    onClick={() => handleSort(key)}
                  >
                    {key === 'symbol'   ? 'Par'       :
                     key === 'price'    ? 'Precio'    :
                     key === 'change24h'? 'Cambio 24h' : 'Volumen'}
                    {sortKey === key && (sortAsc ? ' ↑' : ' ↓')}
                  </th>
                ))}
                <th className="scanner-page__th">High 24h</th>
                <th className="scanner-page__th">Low 24h</th>
                <th className="scanner-page__th">Operaciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 200).map((ticker, i) => {
                const change = parseFloat(ticker.change24h)
                const price  = parseFloat(ticker.price)
                const volume = parseFloat(ticker.quoteVolume)
                return (
                  <motion.tr
                    key={ticker.symbol}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: Math.min(i * 0.005, 0.4) }}
                    className="scanner-page__row"
                  >
                    <td className="scanner-page__symbol">
                      <span className="scanner-page__symbol-name">{ticker.symbol.replace('USDT', '')}</span>
                      <span className="scanner-page__symbol-quote">USDT</span>
                    </td>
                    <td className="scanner-page__price">
                      ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: price < 1 ? 6 : 2 })}
                    </td>
                    <td className={`scanner-page__change ${change >= 0 ? 'positive' : 'negative'}`}>
                      <span className="scanner-page__change-icon">
                        {change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                      </span>
                      {change >= 0 ? '+' : ''}{change.toFixed(2)}%
                    </td>
                    <td className="scanner-page__volume">
                      ${(volume / 1_000_000).toFixed(2)}M
                    </td>
                    <td className="scanner-page__high">${parseFloat(ticker.high24h).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="scanner-page__low">${parseFloat(ticker.low24h).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="scanner-page__count">{ticker.count.toLocaleString('en-US')}</td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
      {filtered.length > 200 && (
        <p className="scanner-page__more">
          Mostrando 200 de {filtered.length} pares. Filtra para ver más.
        </p>
      )}
    </div>
  )
}
