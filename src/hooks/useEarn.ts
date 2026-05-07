import { useQuery } from '@tanstack/react-query'
import { earnApi } from '@/api/earn'

export function useSimpleEarnProducts() {
  return useQuery({
    queryKey: ['earn', 'simple', 'products'],
    queryFn: () => earnApi.getSimpleProducts().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useSimpleEarnPositions() {
  return useQuery({
    queryKey: ['earn', 'simple', 'positions'],
    queryFn: () => earnApi.getSimplePositions().then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}

export function useEthStakingBalance() {
  return useQuery({
    queryKey: ['earn', 'staking', 'eth', 'balance'],
    queryFn: () => earnApi.getEthStakingBalance().then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}

export function useEthStakingHistory() {
  return useQuery({
    queryKey: ['earn', 'staking', 'eth', 'history'],
    queryFn: () => earnApi.getEthStakingHistory().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useSolStakingBalance() {
  return useQuery({
    queryKey: ['earn', 'staking', 'sol', 'balance'],
    queryFn: () => earnApi.getSolStakingBalance().then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}

export function useDualProducts() {
  return useQuery({
    queryKey: ['earn', 'dual', 'products'],
    queryFn: () => earnApi.getDualProducts().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useDualPositions() {
  return useQuery({
    queryKey: ['earn', 'dual', 'positions'],
    queryFn: () => earnApi.getDualPositions().then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}
