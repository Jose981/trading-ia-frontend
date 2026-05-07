import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface SimpleEarnProduct {
  asset: string
  latestAnnualPercentageRate: string
  tierAnnualPercentageRate: Record<string, string>
  canPurchase: boolean
  canRedeem: boolean
  isSoldOut: boolean
  hot: boolean
  minPurchaseAmount: string
  productId: string
  subscriptionStartTime: number
  status: string
}

export interface SimpleEarnPosition {
  productId: string
  asset: string
  amount: string
  purchaseStatus: string
  redeemPeriod: number
  redeemingAmt: string
  freeAmount: string
  freezingAmt: string
  latestAnnualPercentageRate: string
  yesterdayAirdropAmount: string
  accrualDays: number
  rewardAsset: string
  yesterdayRealTimeRewardAmount: string
  cumulativeBonusReward: string
  cumulativeRealTimeReward: string
  cumulativeTotalReward: string
  canRedeemEarly: boolean
}

export interface EthStakingBalance {
  holdingInETH: string
  holdings: string
  redeemingAmt: string
  pendingPurchaseAmount: string
  totalProfit: string
  fifthSundayRedeemable: boolean
  totalRewardInBETH: string
}

export interface StakingReward {
  time: number
  asset: string
  amount: string
  holdingInETH?: string
  annualPercentageRate?: string
}

export interface SolStakingBalance {
  holdingInSOL: string
  holdings: string
  redeemingAmt: string
  totalProfit: string
}

export interface DualProduct {
  id: string
  investCoin: string
  exercisedCoin: string
  subscribeStartTime: number
  subscribeEndTime: number
  targetPrice: string
  apyRate: string
  optionType: string
  duration: number
  purchasableAmt: string
  minSingleAmount: string
  maxSingleAmount: string
  maxPurchasableAmt: string
  status: string
}

export interface DualPosition {
  id: string
  investCoin: string
  exercisedCoin: string
  subscribeAmt: string
  targetPrice: string
  apyRate: string
  purchaseTime: number
  deliveryDate: number
  optionType: string
  duration: number
  status: string
  settleDate: number
  purchasedAmt: string
}

// ── API functions ────────────────────────────────────────────

export const earnApi = {
  getSimpleProducts: () =>
    apiClient.get<{ rows: SimpleEarnProduct[]; total: number }>('/api/earn/simple/products'),

  getSimplePositions: () =>
    apiClient.get<{ rows: SimpleEarnPosition[]; total: number }>('/api/earn/simple/positions'),

  getEthStakingBalance: () =>
    apiClient.get<EthStakingBalance>('/api/earn/staking/eth/balance'),

  getEthStakingHistory: () =>
    apiClient.get<{ rows: StakingReward[]; total: number }>('/api/earn/staking/eth/history'),

  getSolStakingBalance: () =>
    apiClient.get<SolStakingBalance>('/api/earn/staking/sol/balance'),

  getDualProducts: () =>
    apiClient.get<{ list: DualProduct[]; total: number }>('/api/earn/dual/products'),

  getDualPositions: () =>
    apiClient.get<{ list: DualPosition[]; total: number }>('/api/earn/dual/positions'),
}
