import { useEffect, useRef } from 'react'
import { createChart, ColorType, CrosshairMode } from 'lightweight-charts'
import type { UTCTimestamp, IChartApi, ISeriesApi, CandlestickSeriesOptions } from 'lightweight-charts'
import { useTradingStore } from '@/stores/tradingStore'
import { useKlines } from '@/hooks/useMarket'
import { mockCandles } from '@/mock'
import type { Candle } from '@/types'
import './TradingChart.css'

// ─── Types ───────────────────────────────────────────────────
// When the backend is ready, replace `candles` prop with data
// fetched via React Query / WebSocket and pass it in from the parent.
export interface TradingChartProps {
  /** Override mock data with real candles from the backend */
  candles?: Candle[]
  /** Height in px (default: fills container) */
  height?: number
}

// ─── Chart config (static, separated for clarity) ────────────
const CHART_OPTIONS = {
  layout: {
    background: { type: ColorType.Solid, color: 'transparent' },
    textColor: '#94a3b8',
    fontSize: 11,
    fontFamily: "'JetBrains Mono', monospace",
  },
  grid: {
    vertLines: { color: 'rgba(255,255,255,0.04)' },
    horzLines: { color: 'rgba(255,255,255,0.04)' },
  },
  crosshair: {
    mode: CrosshairMode.Normal,
    vertLine: { color: 'rgba(59,130,246,0.35)', labelBackgroundColor: '#1a2332' },
    horzLine: { color: 'rgba(59,130,246,0.35)', labelBackgroundColor: '#1a2332' },
  },
  rightPriceScale: { borderColor: 'rgba(255,255,255,0.06)', textColor: '#94a3b8' },
  timeScale: { borderColor: 'rgba(255,255,255,0.06)', timeVisible: true, secondsVisible: false },
} as const

const CANDLE_OPTIONS: Partial<CandlestickSeriesOptions> = {
  upColor: '#22c55e',
  downColor: '#ef4444',
  borderUpColor: '#22c55e',
  borderDownColor: '#ef4444',
  wickUpColor: '#22c55e',
  wickDownColor: '#ef4444',
}

export function TradingChart({ candles: candlesProp, height }: TradingChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef    = useRef<IChartApi | null>(null)
  const candleRef   = useRef<ISeriesApi<'Candlestick'> | null>(null)

  const { ticker, selectedTimeframe, selectedMarket } = useTradingStore()

  // Klines reales desde la API — fallback a mock
  const { data: apiCandles } = useKlines(selectedMarket, selectedTimeframe)
  const data = candlesProp ?? apiCandles ?? mockCandles
  const lastCandle = data[data.length - 1]
  const isUp = lastCandle.close >= data[data.length - 2]?.close

  // ── Mount chart ────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return

    const chart = createChart(containerRef.current, {
      ...CHART_OPTIONS,
      width: containerRef.current.clientWidth,
      height: height ?? (containerRef.current.clientHeight || 340),
    })
    chartRef.current = chart

    // Candlestick series
    const candleSeries = chart.addCandlestickSeries(CANDLE_OPTIONS)
    candleRef.current = candleSeries
    candleSeries.setData(
      data.map((c) => ({
        time: c.time as UTCTimestamp,
        open: c.open, high: c.high, low: c.low, close: c.close,
      }))
    )

    // Volume histogram (overlay on price scale)
    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: 'vol',
    })
    chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } })
    volumeSeries.setData(
      data.map((c) => ({
        time: c.time as UTCTimestamp,
        value: c.volume,
        color: c.close >= c.open ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)',
      }))
    )

    chart.timeScale().fitContent()

    // Responsive resize
    const ro = new ResizeObserver(([entry]) => {
      chart.applyOptions({ width: entry.contentRect.width })
    })
    ro.observe(containerRef.current)

    return () => { ro.disconnect(); chart.remove() }
  // Re-mount when timeframe or data source changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTimeframe, candlesProp])

  return (
    <div className="trading-chart">
      {/* Toolbar */}
      <div className="trading-chart__toolbar">
        {/* Par + dirección */}
        <div className="trading-chart__pair">
          <span className="trading-chart__pair-name">{ticker.symbol}</span>
          <span className={`trading-chart__signal ${isUp ? 'buy' : 'sell'}`}>
            {isUp ? '▲' : '▼'} {isUp ? 'BULL' : 'BEAR'}
          </span>
        </div>

        {/* Precio actual + OHLC */}
        <div className="trading-chart__price-info">
          <span className="trading-chart__current-price">
            ${ticker.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          <span className={`trading-chart__change ${ticker.changePercent24h >= 0 ? 'positive' : 'negative'}`}>
            {ticker.changePercent24h >= 0 ? '+' : ''}{ticker.changePercent24h.toFixed(2)}%
          </span>
        </div>

        {/* OHLC de la última vela */}
        <div className="trading-chart__ohlc">
          {(['O', 'H', 'L', 'C'] as const).map((label, i) => {
            const vals = [lastCandle.open, lastCandle.high, lastCandle.low, lastCandle.close]
            return (
              <div key={label} className="trading-chart__ohlc-item">
                <span className="trading-chart__ohlc-label">{label}</span>
                <span className="trading-chart__ohlc-value">
                  {vals[i].toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Chart canvas — lightweight-charts mounts here */}
      <div className="trading-chart__body">
        <div ref={containerRef} className="trading-chart__canvas-wrapper" />
      </div>
    </div>
  )
}
