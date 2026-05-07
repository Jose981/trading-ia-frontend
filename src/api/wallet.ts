import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface CoinInfo {
  coin: string
  name: string
  free: string
  locked: string
  freeze: string
  withdrawing: string
  depositAllEnable: boolean
  withdrawAllEnable: boolean
  networkList: Array<{
    network: string
    name: string
    withdrawEnable: boolean
    depositEnable: boolean
    minWithdrawAmount: string
    withdrawFee: string
  }>
}

export interface DepositAddress {
  address: string
  coin: string
  tag: string
  url: string
}

export interface DepositRecord {
  id: string
  amount: string
  coin: string
  network: string
  status: number
  address: string
  txId: string
  insertTime: number
  confirmTimes: string
}

export interface WithdrawRecord {
  id: string
  amount: string
  transactionFee: string
  coin: string
  status: number
  address: string
  txId: string
  applyTime: string
  network: string
  transferType: number
}

export interface WalletSnapshot {
  code: number
  msg: string
  snapshotVos: Array<{
    data: {
      balances?: Array<{ asset: string; free: string; locked: string }>
      totalAssetOfBtc?: string
    }
    type: string
    updateTime: number
  }>
}

export interface SystemStatus {
  status: number
  msg: string
}

export interface DustAsset {
  asset: string
  assetFullName: string
  amountFree: string
  toBTC: string
  toBNB: string
  toBNBOffExchange: string
  exchange: string
}

// ── API functions ────────────────────────────────────────────

export const walletApi = {
  getCoins: () =>
    apiClient.get<CoinInfo[]>('/api/wallet/coins'),

  getDepositAddress: (coin: string, network?: string) =>
    apiClient.get<DepositAddress>('/api/wallet/deposit/address', {
      params: { coin, network },
    }),

  getDepositHistory: (params?: { coin?: string; startTime?: number; endTime?: number }) =>
    apiClient.get<DepositRecord[]>('/api/wallet/deposit/history', { params }),

  getWithdrawHistory: (params?: { coin?: string; startTime?: number; endTime?: number }) =>
    apiClient.get<WithdrawRecord[]>('/api/wallet/withdraw/history', { params }),

  getSnapshot: (type: 'SPOT' | 'FUTURES' | 'MARGIN') =>
    apiClient.get<WalletSnapshot>('/api/wallet/snapshot', { params: { type } }),

  getStatus: () =>
    apiClient.get<SystemStatus>('/api/wallet/status'),

  getDust: () =>
    apiClient.get<{ details: DustAsset[] }>('/api/wallet/dust'),
}
