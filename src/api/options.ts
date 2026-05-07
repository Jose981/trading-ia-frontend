import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface OptionsExchangeInfo {
  timezone: string
  serverTime: number
  optionContracts: Array<{
    id: number
    baseAsset: string
    quoteAsset: string
    underlying: string
    settleAsset: string
  }>
}

export interface OptionsIndexPrice {
  time: number
  indexPrice: string
}

export interface OptionsMarkPrice {
  symbol: string
  markPrice: string
  bidIV: string
  askIV: string
  markIV: string
  delta: string
  theta: string
  gamma: string
  vega: string
  highPriceLimit: string
  lowPriceLimit: string
}

export interface OptionsKline {
  time: number
  open: string
  high: string
  low: string
  close: string
  volume: string
  amount: string
  takerBuyVolume: string
  takerBuyAmount: string
  openInterest: string
}

export interface OptionsDepth {
  bids: Array<[string, string]>
  asks: Array<[string, string]>
  T: number
  u: number
}

export interface OptionsExpiryInfo {
  strikes: string[]
  expirationDate: string
  strikeCount: number
}

export interface OptionsTrade {
  id: string
  price: string
  qty: string
  quoteQty: string
  side: number
  time: number
}

export interface OptionsAccountResponse {
  asset: Array<{
    asset: string
    marginBalance: string
    equity: string
    unrealizedPNL: string
    maintMargin: string
  }>
}

export interface OptionsPosition {
  entryPrice: string
  symbol: string
  side: string
  quantity: string
  reducibleQty: string
  markValue: string
  ror: string
  unrealizedPNL: string
  markPrice: string
  strikePrice: string
  positionCost: string
  expiryDate: number
  priceScale: number
  quantityScale: number
  optionSide: string
  quoteAsset: string
  time: number
}

// ── API functions ────────────────────────────────────────────

export const optionsApi = {
  getExchangeInfo: () =>
    apiClient.get<OptionsExchangeInfo>('/api/options/exchange-info'),

  getIndexPrice: (underlying: string) =>
    apiClient.get<OptionsIndexPrice>(`/api/options/index-price/${underlying}`),

  getMarkPrice: (symbol: string) =>
    apiClient.get<OptionsMarkPrice>(`/api/options/mark-price/${symbol}`),

  getKlines: (symbol: string, interval = '1h', limit = 100) =>
    apiClient.get<OptionsKline[]>(`/api/options/${symbol}/klines`, {
      params: { interval, limit },
    }),

  getDepth: (symbol: string) =>
    apiClient.get<OptionsDepth>(`/api/options/${symbol}/depth`),

  getExpiryInfo: (underlying: string) =>
    apiClient.get<OptionsExpiryInfo>(`/api/options/${underlying}/expiry-info`),

  getTrades: (symbol: string, limit = 50) =>
    apiClient.get<OptionsTrade[]>(`/api/options/${symbol}/trades`, {
      params: { limit },
    }),

  getAccount: () =>
    apiClient.get<OptionsAccountResponse>('/api/options/account'),

  getPositions: () =>
    apiClient.get<OptionsPosition[]>('/api/options/positions'),
}
