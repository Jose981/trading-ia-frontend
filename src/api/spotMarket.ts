import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface SpotTickerResponse {
  symbol: string
  price: string
  change24h: string
  volume: string
  quoteVolume: string
  high24h: string
  low24h: string
  openPrice: string
  prevClose: string
  count: number
  timestamp: number
  cached_at: string
}

export interface SpotPriceResponse {
  symbol: string
  price: string
}

export interface KlineResponse {
  time: number
  open: string
  high: string
  low: string
  close: string
  volume: string
}

export interface OrderBookEntry {
  price: string
  quantity: string
}

export interface OrderBookResponse {
  symbol: string
  lastUpdateId: number
  bids: OrderBookEntry[]
  asks: OrderBookEntry[]
}

export interface TradeResponse {
  id: number
  price: string
  qty: string
  quoteQty: string
  time: number
  isBuyerMaker: boolean
  isBestMatch: boolean
}

export interface AggTradeResponse {
  a: number
  p: string
  q: string
  f: number
  l: number
  T: number
  m: boolean
  M: boolean
}

export interface AvgPriceResponse {
  mins: number
  price: string
}

export interface ExchangeInfoResponse {
  timezone: string
  serverTime: number
  symbols: Array<{
    symbol: string
    status: string
    baseAsset: string
    quoteAsset: string
  }>
}

export interface BookTickerResponse {
  symbol: string
  bidPrice: string
  bidQty: string
  askPrice: string
  askQty: string
}

// ── API functions ────────────────────────────────────────────

export const spotMarketApi = {
  getTicker: (symbol: string) =>
    apiClient.get<SpotTickerResponse>(`/api/spot/market/${symbol}`),

  getPrice: (symbol: string) =>
    apiClient.get<SpotPriceResponse>(`/api/spot/market/${symbol}/price`),

  getKlines: (symbol: string, interval = '1h', limit = 100) =>
    apiClient.get<KlineResponse[]>(`/api/spot/market/${symbol}/klines`, {
      params: { interval, limit },
    }),

  getOrderBook: (symbol: string, limit = 20) =>
    apiClient.get<OrderBookResponse>(`/api/spot/market/${symbol}/book`, {
      params: { limit },
    }),

  getTrades: (symbol: string, limit = 50) =>
    apiClient.get<TradeResponse[]>(`/api/spot/market/${symbol}/trades`, {
      params: { limit },
    }),

  getAggTrades: (
    symbol: string,
    params?: { limit?: number; startTime?: number; endTime?: number }
  ) =>
    apiClient.get<AggTradeResponse[]>(`/api/spot/market/${symbol}/agg-trades`, {
      params,
    }),

  getAvgPrice: (symbol: string) =>
    apiClient.get<AvgPriceResponse>(`/api/spot/market/${symbol}/avg-price`),

  getExchangeInfo: () =>
    apiClient.get<ExchangeInfoResponse>('/api/spot/market/exchange-info'),

  getAllTickers: () =>
    apiClient.get<SpotTickerResponse[]>('/api/spot/market/tickers'),

  getBookTickers: () =>
    apiClient.get<BookTickerResponse[]>('/api/spot/market/book-tickers'),

  ping: () =>
    apiClient.get<{ ping: boolean }>('/api/spot/market/ping'),
}
