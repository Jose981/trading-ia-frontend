import { create } from 'zustand'

export type PageId =
  | 'dashboard'
  | 'trading'
  | 'ai-signals'
  | 'portfolio'
  | 'futures'
  | 'wallet'
  | 'margin'
  | 'earn'
  | 'scanner'
  | 'algo'
  | 'convert'
  | 'options'
  | 'settings'

interface UiStore {
  currentPage: PageId
  navigateTo: (page: PageId) => void
}

export const useUiStore = create<UiStore>((set) => ({
  currentPage: 'dashboard',
  navigateTo: (page) => set({ currentPage: page }),
}))
