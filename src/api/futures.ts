import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface FuturesTickerResponse {
  symbol: string
  price: string
  change24h: string
  volume: string
  high24h: string
  low24h: string
  openInterest: string
  fundingRate?: string
  nextFundingTime?: number
}

export interface FuturesKlineResponse {
  time: number
  open: string
  high: string
  low: string
  close: string
  volume: string
}

export interface FundingRateResponse {
  symbol: string
  fundingRate: string
  fundingTime: number
}

export interface OpenInterestResponse {
  symbol: string
  openInterest: string
  time: number
}

export interface LongShortRatioResponse {
  symbol: string
  longShortRatio: string
  longAccount: string
  shortAccount: string
  timestamp: number
}

export interface FuturesExchangeInfoResponse {
  timezone: string
  serverTime: number
  symbols: Array<{
    symbol: string
    status: string
    baseAsset: string
    quoteAsset: string
    contractType: string
  }>
}

// ── API functions ────────────────────────────────────────────

export const futuresApi = {
  // USDS-M
  usdsTicker: (symbol: string) =>
    apiClient.get<FuturesTickerResponse>(`/api/futures/usds/${symbol}`),

  usdsKlines: (symbol: string, interval = '1h', limit = 100) =>
    apiClient.get<FuturesKlineResponse[]>(`/api/futures/usds/${symbol}/klines`, {
      params: { interval, limit },
    }),

  usdsBook: (symbol: string, limit = 20) =>
    apiClient.get(`/api/futures/usds/${symbol}/book`, { params: { limit } }),

  usdsFunding: (symbol: string) =>
    apiClient.get<FundingRateResponse[]>(`/api/futures/usds/${symbol}/funding`),

  usdsOI: (symbol: string) =>
    apiClient.get<OpenInterestResponse>(`/api/futures/usds/${symbol}/oi`),

  usdsLSRatio: (symbol: string) =>
    apiClient.get<LongShortRatioResponse>(`/api/futures/usds/${symbol}/ls-ratio`),

  usdsExchangeInfo: () =>
    apiClient.get<FuturesExchangeInfoResponse>('/api/futures/usds/exchange-info'),

  // Coin-M
  coinTicker: (symbol: string) =>
    apiClient.get<FuturesTickerResponse>(`/api/futures/coin/${symbol}`),

  coinKlines: (symbol: string, interval = '1h', limit = 100) =>
    apiClient.get<FuturesKlineResponse[]>(`/api/futures/coin/${symbol}/klines`, {
      params: { interval, limit },
    }),
}
