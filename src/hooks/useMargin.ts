import { useQuery } from '@tanstack/react-query'
import { marginApi } from '@/api/margin'

export function useMarginAccount() {
  return useQuery({
    queryKey: ['margin', 'cross-account'],
    queryFn: () => marginApi.getCrossAccount().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useIsolatedMargin(symbol: string) {
  return useQuery({
    queryKey: ['margin', 'isolated', symbol],
    queryFn: () => marginApi.getIsolatedAccount(symbol).then((r) => r.data),
    enabled: !!symbol,
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useBorrowHistory(asset?: string) {
  return useQuery({
    queryKey: ['margin', 'borrow-history', asset],
    queryFn: () => marginApi.getBorrowHistory({ asset }).then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useRepayHistory(asset?: string) {
  return useQuery({
    queryKey: ['margin', 'repay-history', asset],
    queryFn: () => marginApi.getRepayHistory({ asset }).then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useInterestHistory(asset?: string) {
  return useQuery({
    queryKey: ['margin', 'interest-history', asset],
    queryFn: () => marginApi.getInterestHistory({ asset }).then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useMarginOpenOrders(symbol?: string) {
  return useQuery({
    queryKey: ['margin', 'open-orders', symbol],
    queryFn: () => marginApi.getOpenOrders(symbol).then((r) => r.data),
    refetchInterval: 10_000,
    staleTime: 8_000,
  })
}

export function useMarginPairs() {
  return useQuery({
    queryKey: ['margin', 'pairs'],
    queryFn: () => marginApi.getPairs().then((r) => r.data),
    staleTime: 60 * 60 * 1000,
  })
}

export function useMarginLiquidations(symbol?: string) {
  return useQuery({
    queryKey: ['margin', 'liquidations', symbol],
    queryFn: () => marginApi.getLiquidations(symbol).then((r) => r.data),
    staleTime: 60_000,
  })
}
