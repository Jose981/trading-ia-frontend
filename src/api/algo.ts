import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface AlgoOrder {
  algoId: string
  symbol: string
  side: string
  totalQty: string
  executedQty: string
  executedAmt: string
  avgPrice: string
  clientAlgoId: string
  bookTime: number
  endTime: number
  algoStatus: string
  algoType: string
  urgency: string
}

export interface AlgoSubOrder {
  algoId: string
  orderId: number
  orderStatus: string
  executedQty: string
  executedAmt: string
  feeAmt: string
  feeAsset: string
  bookTime: number
  avgPrice: string
  side: string
  qty: string
  timeInForce: string
}

// ── API functions ────────────────────────────────────────────

export const algoApi = {
  // Futures algo
  getFuturesOrders: () =>
    apiClient.get<{ orders: AlgoOrder[]; total: number }>('/api/algo/futures/orders'),

  getFuturesHistory: () =>
    apiClient.get<{ orders: AlgoOrder[]; total: number }>('/api/algo/futures/history'),

  getFuturesSubOrders: (algoId: string) =>
    apiClient.get<{ subOrders: AlgoSubOrder[]; total: number }>(`/api/algo/futures/sub-orders/${algoId}`),

  // Spot algo
  getSpotOrders: () =>
    apiClient.get<{ orders: AlgoOrder[]; total: number }>('/api/algo/spot/orders'),

  getSpotHistory: () =>
    apiClient.get<{ orders: AlgoOrder[]; total: number }>('/api/algo/spot/history'),
}
