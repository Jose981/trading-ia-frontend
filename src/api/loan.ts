import { apiClient } from './client'

// ── Response types ───────────────────────────────────────────

export interface CryptoLoanIncome {
  asset: string
  type: string
  amount: string
  timestamp: number
  tranId: string
}

export interface CryptoLoanOngoing {
  orderId: string
  loanAsset: string
  loanAmount: string
  collateralAsset: string
  collateralAmount: string
  hourlyInterestRate: string
  currentInterest: string
  expirationTime: number
  collateralRate: string
  loanTerm: number
  status: string
}

export interface LoanRepaymentRecord {
  orderId: string
  loanAsset: string
  repayAmount: string
  collateralAsset: string
  collateralReturn: string
  repayStatus: string
  repayTime: number
}

export interface LoanRate {
  loanAsset: string
  flexibleMinBorrowable: string
  flexibleHourlyInterestRate: string
  flexibleYearlyInterestRate: string
}

export interface VipLoan {
  orderId: string
  loanAsset: string
  loanAmount: string
  collateralAsset: string
  collateralAmount: string
  currentInterest: string
  startTime: number
  status: string
}

export interface VipCollateralRate {
  collateralCoin: string
  initialRisk: string
  marginCallRisk: string
  liquidationRisk: string
}

// ── API functions ────────────────────────────────────────────

export const loanApi = {
  getCryptoIncome: () =>
    apiClient.get<{ rows: CryptoLoanIncome[]; total: number }>('/api/loan/crypto/income'),

  getCryptoOngoing: () =>
    apiClient.get<{ rows: CryptoLoanOngoing[]; total: number }>('/api/loan/crypto/ongoing'),

  getCryptoRepaymentHistory: () =>
    apiClient.get<{ rows: LoanRepaymentRecord[]; total: number }>('/api/loan/crypto/repayment-history'),

  getCryptoRates: () =>
    apiClient.get<{ rows: LoanRate[] }>('/api/loan/crypto/rates'),

  getVipOngoing: () =>
    apiClient.get<{ rows: VipLoan[]; total: number }>('/api/loan/vip/ongoing'),

  getVipRepaymentHistory: () =>
    apiClient.get<{ rows: LoanRepaymentRecord[]; total: number }>('/api/loan/vip/repayment-history'),

  getVipCollateralRate: () =>
    apiClient.get<{ data: VipCollateralRate[] }>('/api/loan/vip/collateral/rate'),
}
