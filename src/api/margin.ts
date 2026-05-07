import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface MarginAccountResponse {
  borrowEnabled: boolean
  marginLevel: string
  totalAssetOfBtc: string
  totalLiabilityOfBtc: string
  totalNetAssetOfBtc: string
  tradeEnabled: boolean
  transferEnabled: boolean
  userAssets: Array<{
    asset: string
    borrowed: string
    free: string
    interest: string
    locked: string
    netAsset: string
  }>
}

export interface IsolatedMarginResponse {
  assets: Array<{
    baseAsset: { asset: string; borrowEnabled: boolean; free: string; interest: string; locked: string; netAsset: string }
    quoteAsset: { asset: string; borrowEnabled: boolean; free: string; interest: string; locked: string; netAsset: string }
    symbol: string
    isolatedCreated: boolean
    enabled: boolean
    marginLevel: string
    marginLevelStatus: string
    marginRatio: string
    indexPrice: string
    liquidatePrice: string
    liquidateRate: string
    tradeEnabled: boolean
  }>
  totalAssetOfBtc: string
  totalLiabilityOfBtc: string
  totalNetAssetOfBtc: string
}

export interface BorrowRecord {
  isolatedSymbol: string
  txId: number
  asset: string
  principal: string
  timestamp: number
  status: string
}

export interface RepayRecord {
  isolatedSymbol: string
  amount: string
  asset: string
  interest: string
  principal: string
  status: string
  timestamp: number
  txId: number
}

export interface InterestRecord {
  isolatedSymbol: string
  asset: string
  interest: string
  interestRate: string
  principal: string
  timestamp: number
  type: string
}

export interface MarginPair {
  base: string
  id: number
  isBuyAllowed: boolean
  isMarginTrade: boolean
  isSellAllowed: boolean
  quote: string
  symbol: string
}

export interface LiquidationRecord {
  avgPrice: string
  executedQty: string
  orderId: number
  price: string
  qty: string
  side: string
  symbol: string
  timeInForce: string
  isIsolated: boolean
  updatedTime: number
}

// ── API functions ────────────────────────────────────────────

export const marginApi = {
  getCrossAccount: () =>
    apiClient.get<MarginAccountResponse>('/api/margin/account'),

  getIsolatedAccount: (symbol: string) =>
    apiClient.get<IsolatedMarginResponse>(`/api/margin/isolated/${symbol}`),

  getBorrowHistory: (params?: { asset?: string; startTime?: number }) =>
    apiClient.get<{ rows: BorrowRecord[]; total: number }>('/api/margin/borrow/history', { params }),

  getRepayHistory: (params?: { asset?: string; startTime?: number }) =>
    apiClient.get<{ rows: RepayRecord[]; total: number }>('/api/margin/repay/history', { params }),

  getInterestHistory: (params?: { asset?: string; startTime?: number }) =>
    apiClient.get<{ rows: InterestRecord[]; total: number }>('/api/margin/interest/history', { params }),

  getOpenOrders: (symbol?: string) =>
    apiClient.get('/api/margin/orders', { params: symbol ? { symbol } : {} }),

  getPairs: () =>
    apiClient.get<MarginPair[]>('/api/margin/pairs'),

  getLiquidations: (symbol?: string) =>
    apiClient.get<{ rows: LiquidationRecord[]; total: number }>('/api/margin/liquidations', {
      params: symbol ? { symbol } : {},
    }),
}
