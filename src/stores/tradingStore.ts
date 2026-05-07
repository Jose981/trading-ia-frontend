import { create } from 'zustand'
import type { BotState, AiSignal, PortfolioStats, Ticker, Timeframe, Market, ActivityLog } from '@/types'
import {
  mockBotState,
  mockAiSignal,
  mockStats,
  mockTicker,
  mockLogs,
} from '@/mock'

interface TradingStore {
  // State
  botState: BotState
  aiSignal: AiSignal
  stats: PortfolioStats
  ticker: Ticker
  logs: ActivityLog[]
  selectedTimeframe: Timeframe
  selectedMarket: Market
  isSidebarExpanded: boolean

  // Actions
  startBot: () => void
  stopBot: () => void
  setTimeframe: (tf: Timeframe) => void
  setMarket: (market: Market) => void
  toggleSidebar: () => void
  addLog: (log: ActivityLog) => void
  updateTicker: (ticker: Ticker) => void
  updateAiSignal: (signal: AiSignal) => void
}

export const useTradingStore = create<TradingStore>((set) => ({
  botState: mockBotState,
  aiSignal: mockAiSignal,
  stats: mockStats,
  ticker: mockTicker,
  logs: mockLogs,
  selectedTimeframe: '1h',
  selectedMarket: 'BTC/USDT',
  isSidebarExpanded: false,

  startBot: () =>
    set((state) => ({
      botState: { ...state.botState, status: 'RUNNING' },
    })),

  stopBot: () =>
    set((state) => ({
      botState: { ...state.botState, status: 'STOPPED' },
    })),

  setTimeframe: (tf) => set({ selectedTimeframe: tf }),

  setMarket: (market) => set({ selectedMarket: market }),

  toggleSidebar: () =>
    set((state) => ({ isSidebarExpanded: !state.isSidebarExpanded })),

  addLog: (log) =>
    set((state) => ({
      logs: [log, ...state.logs].slice(0, 100),
    })),

  updateTicker: (ticker) => set({ ticker }),

  updateAiSignal: (signal) => set({ aiSignal: signal }),
}))
