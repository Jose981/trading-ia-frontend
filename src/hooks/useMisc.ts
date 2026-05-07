import { useQuery } from '@tanstack/react-query'
import { convertApi } from '@/api/convert'
import { miscApi } from '@/api/misc'
import { loanApi } from '@/api/loan'
import { optionsApi } from '@/api/options'

// ── Convert ───────────────────────────────────────────────────
export function useConvertPairs() {
  return useQuery({
    queryKey: ['convert', 'pairs'],
    queryFn: () => convertApi.getPairs().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useConvertHistory() {
  return useQuery({
    queryKey: ['convert', 'history'],
    queryFn: () => convertApi.getHistory().then((r) => r.data),
    staleTime: 60_000,
  })
}

// ── Loans ─────────────────────────────────────────────────────
export function useCryptoOngoingLoans() {
  return useQuery({
    queryKey: ['loan', 'crypto', 'ongoing'],
    queryFn: () => loanApi.getCryptoOngoing().then((r) => r.data),
    refetchInterval: 60_000,
    staleTime: 55_000,
  })
}

export function useLoanRates() {
  return useQuery({
    queryKey: ['loan', 'crypto', 'rates'],
    queryFn: () => loanApi.getCryptoRates().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

// ── Options ───────────────────────────────────────────────────
export function useOptionsPositions() {
  return useQuery({
    queryKey: ['options', 'positions'],
    queryFn: () => optionsApi.getPositions().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useOptionsAccount() {
  return useQuery({
    queryKey: ['options', 'account'],
    queryFn: () => optionsApi.getAccount().then((r) => r.data),
    refetchInterval: 30_000,
    staleTime: 25_000,
  })
}

export function useOptionsMarkPrice(symbol: string) {
  return useQuery({
    queryKey: ['options', 'mark-price', symbol],
    queryFn: () => optionsApi.getMarkPrice(symbol).then((r) => r.data),
    enabled: !!symbol,
    refetchInterval: 5_000,
    staleTime: 4_000,
  })
}

// ── Misc ─────────────────────────────────────────────────────
export function useAlphaTokens() {
  return useQuery({
    queryKey: ['misc', 'alpha', 'tokens'],
    queryFn: () => miscApi.getAlphaTokens().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function useAlphaTickers() {
  return useQuery({
    queryKey: ['misc', 'alpha', 'tickers'],
    queryFn: () => miscApi.getAlphaTickers().then((r) => r.data),
    refetchInterval: 15_000,
    staleTime: 10_000,
  })
}

export function useNftAssets() {
  return useQuery({
    queryKey: ['misc', 'nft', 'assets'],
    queryFn: () => miscApi.getNftAssets().then((r) => r.data),
    staleTime: 5 * 60 * 1000,
  })
}

export function usePayHistory() {
  return useQuery({
    queryKey: ['misc', 'pay', 'history'],
    queryFn: () => miscApi.getPayHistory().then((r) => r.data),
    staleTime: 60_000,
  })
}
