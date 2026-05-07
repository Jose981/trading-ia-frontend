import { useQuery } from '@tanstack/react-query'
import { walletApi } from '@/api/wallet'

export function useWalletCoins() {
  return useQuery({
    queryKey: ['wallet', 'coins'],
    queryFn: () => walletApi.getCoins().then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useDepositAddress(coin: string, network?: string) {
  return useQuery({
    queryKey: ['wallet', 'deposit-address', coin, network],
    queryFn: () => walletApi.getDepositAddress(coin, network).then((r) => r.data),
    enabled: !!coin,
    staleTime: 5 * 60 * 1000,
  })
}

export function useDepositHistory(params?: { coin?: string; startTime?: number; endTime?: number }) {
  return useQuery({
    queryKey: ['wallet', 'deposit-history', params],
    queryFn: () => walletApi.getDepositHistory(params).then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useWithdrawHistory(params?: { coin?: string; startTime?: number; endTime?: number }) {
  return useQuery({
    queryKey: ['wallet', 'withdraw-history', params],
    queryFn: () => walletApi.getWithdrawHistory(params).then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useWalletSnapshot(type: 'SPOT' | 'FUTURES' | 'MARGIN') {
  return useQuery({
    queryKey: ['wallet', 'snapshot', type],
    queryFn: () => walletApi.getSnapshot(type).then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useSystemStatus() {
  return useQuery({
    queryKey: ['wallet', 'status'],
    queryFn: () => walletApi.getStatus().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useDust() {
  return useQuery({
    queryKey: ['wallet', 'dust'],
    queryFn: () => walletApi.getDust().then((r) => r.data),
    staleTime: 60_000,
  })
}
