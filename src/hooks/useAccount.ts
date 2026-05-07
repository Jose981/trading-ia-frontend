import { useQuery } from '@tanstack/react-query'
import { accountApi } from '@/api/account'

export function useAccountInfo() {
  return useQuery({
    queryKey: ['account', 'info'],
    queryFn: () => accountApi.getInfo().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useAccountBalances() {
  return useQuery({
    queryKey: ['account', 'balances'],
    queryFn: () => accountApi.getBalances().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
    select: (data) => data.filter((b) => parseFloat(b.free) > 0 || parseFloat(b.locked) > 0),
  })
}

export function useOpenOrders() {
  return useQuery({
    queryKey: ['account', 'orders', 'open'],
    queryFn: () => accountApi.getOpenOrders().then((r) => r.data),
    refetchInterval: 10_000,
    staleTime: 8_000,
  })
}

export function useOrderHistory() {
  return useQuery({
    queryKey: ['account', 'orders', 'history'],
    queryFn: () => accountApi.getOrderHistory().then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useAccountTrades() {
  return useQuery({
    queryKey: ['account', 'trades'],
    queryFn: () => accountApi.getTrades().then((r) => r.data),
    staleTime: 30_000,
  })
}

export function useApiPermissions() {
  return useQuery({
    queryKey: ['account', 'permissions'],
    queryFn: () => accountApi.getPermissions().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}
