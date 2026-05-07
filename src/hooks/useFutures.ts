import { useQuery } from '@tanstack/react-query'
import { futuresApi } from '@/api/futures'

function toApiSymbol(symbol: string) {
  return symbol.replace('/', '')
}

export function useFuturesTicker(symbol: string) {
  return useQuery({
    queryKey: ['futures', 'usds', 'ticker', symbol],
    queryFn: () => futuresApi.usdsTicker(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}

export function useFuturesKlines(symbol: string, interval = '1h', limit = 100) {
  return useQuery({
    queryKey: ['futures', 'usds', 'klines', symbol, interval, limit],
    queryFn: () =>
      futuresApi.usdsKlines(toApiSymbol(symbol), interval, limit).then((r) => r.data),
    refetchInterval: 15_000,
    staleTime: 10_000,
  })
}

export function useFundingRate(symbol: string) {
  return useQuery({
    queryKey: ['futures', 'usds', 'funding', symbol],
    queryFn: () => futuresApi.usdsFunding(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}

export function useOpenInterest(symbol: string) {
  return useQuery({
    queryKey: ['futures', 'usds', 'oi', symbol],
    queryFn: () => futuresApi.usdsOI(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useLongShortRatio(symbol: string) {
  return useQuery({
    queryKey: ['futures', 'usds', 'ls-ratio', symbol],
    queryFn: () => futuresApi.usdsLSRatio(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useFuturesExchangeInfo() {
  return useQuery({
    queryKey: ['futures', 'exchange-info'],
    queryFn: () => futuresApi.usdsExchangeInfo().then((r) => r.data),
    staleTime: 60 * 60 * 1000,
  })
}

export function useCoinFuturesTicker(symbol: string) {
  return useQuery({
    queryKey: ['futures', 'coin', 'ticker', symbol],
    queryFn: () => futuresApi.coinTicker(toApiSymbol(symbol)).then((r) => r.data),
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}
