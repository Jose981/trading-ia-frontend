import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface AccountBalance {
  asset: string
  free: string
  locked: string
  total?: string
}

export interface AccountInfoResponse {
  makerCommission: number
  takerCommission: number
  buyerCommission: number
  sellerCommission: number
  canTrade: boolean
  canWithdraw: boolean
  canDeposit: boolean
  accountType: string
  balances: AccountBalance[]
  uid?: number
  updateTime: number
}

export interface AccountOrder {
  symbol: string
  orderId: number
  clientOrderId: string
  price: string
  origQty: string
  executedQty: string
  status: string
  type: string
  side: string
  time: number
  updateTime: number
  isWorking: boolean
  origQuoteOrderQty: string
}

export interface AccountTrade {
  symbol: string
  id: number
  orderId: number
  price: string
  qty: string
  quoteQty: string
  commission: string
  commissionAsset: string
  time: number
  isBuyer: boolean
  isMaker: boolean
  isBestMatch: boolean
}

export interface ApiPermissions {
  ipRestrict: boolean
  createTime: number
  enableWithdrawals: boolean
  enableInternalTransfer: boolean
  permitsUniversalTransfer: boolean
  enableVanillaOptions: boolean
  enableReading: boolean
  enableFutures: boolean
  enableMargin: boolean
  enableSpotAndMarginTrading: boolean
  tradingAuthorityExpirationTime: number
}

// ── API functions ────────────────────────────────────────────

export const accountApi = {
  getInfo: () =>
    apiClient.get<AccountInfoResponse>('/api/account/info'),

  getBalances: () =>
    apiClient.get<AccountBalance[]>('/api/account/balances'),

  getOpenOrders: () =>
    apiClient.get<AccountOrder[]>('/api/account/orders'),

  getOrderHistory: () =>
    apiClient.get<AccountOrder[]>('/api/account/orders/history'),

  getTrades: () =>
    apiClient.get<AccountTrade[]>('/api/account/trades'),

  getPermissions: () =>
    apiClient.get<ApiPermissions>('/api/account/permissions'),
}
