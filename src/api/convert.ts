import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface ConvertPair {
  fromAsset: string
  toAsset: string
  fromAssetMinAmount: string
  fromAssetMaxAmount: string
  toAssetMinAmount: string
  toAssetMaxAmount: string
}

export interface ConvertExchangeInfo {
  fromAsset: string
  toAsset: string
  convertEnabled: boolean
  limitless: boolean
  scales: Array<{
    scale: string
    expiryTime: number
    fromAsset: string
    toAsset: string
    fromAmount: string
    toAmount: string
    ratio: string
    inverseRatio: string
  }>
}

export interface ConvertHistoryRecord {
  quoteId: string
  orderId: string
  orderStatus: string
  fromAsset: string
  fromAmount: string
  toAsset: string
  toAmount: string
  ratio: string
  inverseRatio: string
  createTime: number
}

export interface ConvertOrderStatus {
  orderId: string
  orderStatus: string
  fromAsset: string
  fromAmount: string
  toAsset: string
  toAmount: string
  ratio: string
  inverseRatio: string
  createTime: number
}

// ── API functions ────────────────────────────────────────────

export const convertApi = {
  getPairs: () =>
    apiClient.get<ConvertPair[]>('/api/convert/pairs'),

  getExchangeInfo: () =>
    apiClient.get<ConvertExchangeInfo[]>('/api/convert/exchangeInfo'),

  getHistory: () =>
    apiClient.get<{ list: ConvertHistoryRecord[]; startTime: number; endTime: number }>('/api/convert/history'),

  getOrder: (orderId: string) =>
    apiClient.get<ConvertOrderStatus>(`/api/convert/order/${orderId}`),
}
