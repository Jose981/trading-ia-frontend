import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface MiningAlgorithm {
  algoName: string
  algoId: number
  poolIndex: number
  unit: string
}

export interface MiningStats {
  fifteenMinHashRate: string
  dayHashRate: string
  validNum: number
  invalidNum: number
  profitToday: Record<string, string>
  profitYesterday: Record<string, string>
  userName: string
  unit: string
  algo: string
}

export interface NftTransaction {
  orderNo: string
  tokens: Array<{
    network: string
    tokenId: string
    contractAddress: string
  }>
  tradeTime: number
  tradeAmount: string
  tradeCurrency: string
  status: string
  buyerAddress: string
  sellerAddress: string
  tradeType: string
  fee: string
  feeCurrency: string
}

export interface NftAsset {
  network: string
  contractAddress: string
  tokenId: string
  contractName: string
  imageUrl: string
  name: string
  description: string
}

export interface PayRecord {
  orderType: string
  transactionId: string
  transactionTime: number
  amount: string
  currency: string
  fundsDetail: Array<{ currency: string; amount: string }>
}

export interface FiatOrder {
  orderNo: string
  sourceAmount: string
  fiatCurrency: string
  indicatedAmount: string
  cryptoCurrency: string
  totalFee: string
  price: string
  status: string
  createTime: number
  updateTime: number
}

export interface RebateRecord {
  status: string
  type: string
  asset: string
  amount: string
  uId: string
  account: string
  time: number
}

export interface C2CRecord {
  orderNumber: string
  advNo: string
  tradeType: string
  asset: string
  fiat: string
  fiatSymbol: string
  amount: string
  totalPrice: string
  unitPrice: string
  orderStatus: string
  createTime: number
  commission: string
  counterPartNickName: string
  advertisementRole: string
}

export interface AlphaToken {
  tokenAddress: string
  symbol: string
  name: string
  launchDate: number
  chainId: number
  marketCap: string
  price: string
  volume24h: string
}

export interface AlphaTicker {
  symbol: string
  price: string
  change24h: string
  volume24h: string
  high24h: string
  low24h: string
}

// ── API functions ────────────────────────────────────────────

export const miscApi = {
  getMiningAlgorithms: () =>
    apiClient.get<MiningAlgorithm[]>('/api/misc/mining/algorithms'),

  getMiningStats: () =>
    apiClient.get<MiningStats>('/api/misc/mining/stats'),

  getNftHistory: () =>
    apiClient.get<{ total: number; list: NftTransaction[] }>('/api/misc/nft/history'),

  getNftAssets: () =>
    apiClient.get<{ total: number; list: NftAsset[] }>('/api/misc/nft/assets'),

  getPayHistory: () =>
    apiClient.get<{ code: string; data: PayRecord[] }>('/api/misc/pay/history'),

  getFiatOrders: () =>
    apiClient.get<{ code: string; message: string; data: FiatOrder[] }>('/api/misc/fiat/orders'),

  getRebateHistory: () =>
    apiClient.get<{ status: string; type: string; data: RebateRecord[] }>('/api/misc/rebate/history'),

  getC2CHistory: () =>
    apiClient.get<{ code: string; message: string; data: C2CRecord[] }>('/api/misc/c2c/history'),

  getAlphaTokens: () =>
    apiClient.get<AlphaToken[]>('/api/misc/alpha/tokens'),

  getAlphaTickers: () =>
    apiClient.get<AlphaTicker[]>('/api/misc/alpha/tickers'),
}
