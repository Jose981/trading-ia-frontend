import { useQuery } from '@tanstack/react-query'
import { algoApi } from '@/api/algo'

export function useAlgoFuturesOrders() {
  return useQuery({
    queryKey: ['algo', 'futures', 'orders'],
    queryFn: () => algoApi.getFuturesOrders().then((r) => r.data),
    refetchInterval: 15_000,
    staleTime: 10_000,
  })
}

export function useAlgoFuturesHistory() {
  return useQuery({
    queryKey: ['algo', 'futures', 'history'],
    queryFn: () => algoApi.getFuturesHistory().then((r) => r.data),
    staleTime: 60_000,
  })
}

export function useAlgoFuturesSubOrders(algoId: string) {
  return useQuery({
    queryKey: ['algo', 'futures', 'sub-orders', algoId],
    queryFn: () => algoApi.getFuturesSubOrders(algoId).then((r) => r.data),
    enabled: !!algoId,
    staleTime: 15_000,
  })
}

export function useAlgoSpotOrders() {
  return useQuery({
    queryKey: ['algo', 'spot', 'orders'],
    queryFn: () => algoApi.getSpotOrders().then((r) => r.data),
    refetchInterval: 15_000,
    staleTime: 10_000,
  })
}

export function useAlgoSpotHistory() {
  return useQuery({
    queryKey: ['algo', 'spot', 'history'],
    queryFn: () => algoApi.getSpotHistory().then((r) => r.data),
    staleTime: 60_000,
  })
}
