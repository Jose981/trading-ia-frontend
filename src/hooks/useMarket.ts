import { useQuery } from '@tanstack/react-query'
import { spotMarketApi } from '@/api/spotMarket'
import type { Candle } from '@/types'

// Convierte símbolo "BTC/USDT" → "BTCUSDT"
function toApiSymbol(symbol: string) {
  return symbol.replace('/', '')
}

// ── Ticker 24h completo ───────────────────────────────────────
export function useSpotTicker(symbol: string) {
  return useQuery({
    queryKey: ['spot', 'ticker', symbol],
    queryFn: () => spotMarketApi.getTicker(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}

// ── Solo precio ───────────────────────────────────────────────
export function useSpotPrice(symbol: string) {
  return useQuery({
    queryKey: ['spot', 'price', symbol],
    queryFn: () => spotMarketApi.getPrice(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 3_000,
    staleTime: 2_000,
  })
}

// ── Klines (velas) → mapeadas a tipo Candle ──────────────────
export function useKlines(symbol: string, interval = '1h', limit = 100) {
  return useQuery({
    queryKey: ['spot', 'klines', symbol, interval, limit],
    queryFn: async () => {
      const { data } = await spotMarketApi.getKlines(toApiSymbol(symbol), interval, limit)
      return data.map(
        (k): Candle => ({
          time: k.time,
          open: parseFloat(k.open),
          high: parseFloat(k.high),
          low: parseFloat(k.low),
          close: parseFloat(k.close),
          volume: parseFloat(k.volume),
        })
      )
    },
    refetchInterval: 15_000,
    staleTime: 10_000,
  })
}

// ── Orden del libro ───────────────────────────────────────────
export function useOrderBook(symbol: string, limit = 20) {
  return useQuery({
    queryKey: ['spot', 'book', symbol, limit],
    queryFn: () => spotMarketApi.getOrderBook(toApiSymbol(symbol), limit).then((r) => r.data),
    refetchInterval: 2_000,
    staleTime: 1_500,
  })
}

// ── Últimas operaciones ───────────────────────────────────────
export function useSpotTrades(symbol: string, limit = 50) {
  return useQuery({
    queryKey: ['spot', 'trades', symbol, limit],
    queryFn: () => spotMarketApi.getTrades(toApiSymbol(symbol), limit).then((r) => r.data),
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}

// ── Todos los tickers (scanner) ───────────────────────────────
export function useAllTickers() {
  return useQuery({
    queryKey: ['spot', 'all-tickers'],
    queryFn: () => spotMarketApi.getAllTickers().then((r) => r.data),
    refetchInterval: 10_000,
    staleTime: 8_000,
  })
}

// ── Book tickers (mejor bid/ask) ──────────────────────────────
export function useBookTickers() {
  return useQuery({
    queryKey: ['spot', 'book-tickers'],
    queryFn: () => spotMarketApi.getBookTickers().then((r) => r.data),
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}

// ── Precio medio 5m ───────────────────────────────────────────
export function useAvgPrice(symbol: string) {
  return useQuery({
    queryKey: ['spot', 'avg-price', symbol],
    queryFn: () => spotMarketApi.getAvgPrice(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

// ── Exchange info ─────────────────────────────────────────────
export function useExchangeInfo() {
  return useQuery({
    queryKey: ['spot', 'exchange-info'],
    queryFn: () => spotMarketApi.getExchangeInfo().then((r) => r.data),
    staleTime: 60 * 60 * 1000, // 1h
  })
}
