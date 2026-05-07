import type { Candle, AiSignal, Trade, PortfolioStats, ActivityLog, BotState, EquityPoint, Ticker } from '@/types'

// ── Candles (BTC/USDT, últimas 60 velas 1h) ─────────────────
function generateCandles(count: number, startPrice: number): Candle[] {
  const candles: Candle[] = []
  let price = startPrice
  const now = Math.floor(Date.now() / 1000)

  for (let i = count; i >= 0; i--) {
    const change = (Math.random() - 0.48) * price * 0.022
    const open = price
    const close = price + change
    const high = Math.max(open, close) + Math.random() * price * 0.008
    const low = Math.min(open, close) - Math.random() * price * 0.008
    const volume = 80 + Math.random() * 420

    candles.push({
      time: now - i * 3600,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: parseFloat(volume.toFixed(2)),
    })
    price = close
  }
  return candles
}

export const mockCandles: Candle[] = generateCandles(80, 67420)

// ── AI Signal ────────────────────────────────────────────────
export const mockAiSignal: AiSignal = {
  action: 'BUY',
  confidence: 82.4,
  trend: 'BULLISH',
  risk: 'MEDIUM',
  momentum: 64,
  score: 77.8,
  volatility: 38,
  nextPrediction: 68910,
  rsi: 57.3,
  macd: 142.6,
  ema20: 67_150,
  ema50: 66_800,
  generatedAt: Date.now(),
}

// ── Ticker ────────────────────────────────────────────────────
export const mockTicker: Ticker = {
  symbol: 'BTC/USDT',
  price: 67_842.50,
  change24h: 1_247.30,
  changePercent24h: 1.87,
  high24h: 68_530.00,
  low24h: 66_210.00,
  volume24h: 24_810.55,
}

// ── Open Trades ───────────────────────────────────────────────
export const mockTrades: Trade[] = [
  {
    id: 'TRD-0041',
    asset: 'BTC/USDT',
    direction: 'LONG',
    entry: 66_200.00,
    currentPrice: 67_842.50,
    positionSize: 0.12,
    positionValue: 8_141.10,
    roi: 2.48,
    pnl: 197.10,
    stopLoss: 65_000.00,
    takeProfit: 70_000.00,
    status: 'OPEN',
    openedAt: Date.now() - 7_200_000,
    leverage: 3,
  },
  {
    id: 'TRD-0040',
    asset: 'ETH/USDT',
    direction: 'LONG',
    entry: 3_480.00,
    currentPrice: 3_521.00,
    positionSize: 0.8,
    positionValue: 2_816.80,
    roi: 1.18,
    pnl: 32.80,
    stopLoss: 3_350.00,
    takeProfit: 3_700.00,
    status: 'OPEN',
    openedAt: Date.now() - 3_600_000,
    leverage: 2,
  },
  {
    id: 'TRD-0039',
    asset: 'SOL/USDT',
    direction: 'SHORT',
    entry: 178.40,
    currentPrice: 174.20,
    positionSize: 12,
    positionValue: 2_090.40,
    roi: 2.35,
    pnl: 50.40,
    stopLoss: 185.00,
    takeProfit: 165.00,
    status: 'OPEN',
    openedAt: Date.now() - 10_800_000,
    leverage: 2,
  },
  {
    id: 'TRD-0038',
    asset: 'BNB/USDT',
    direction: 'LONG',
    entry: 610.00,
    currentPrice: 601.50,
    positionSize: 3,
    positionValue: 1_804.50,
    roi: -1.39,
    pnl: -25.50,
    stopLoss: 590.00,
    takeProfit: 650.00,
    status: 'OPEN',
    openedAt: Date.now() - 14_400_000,
    leverage: 1,
  },
]

// ── Portfolio Stats ──────────────────────────────────────────
export const mockStats: PortfolioStats = {
  balance: 124_520.40,
  equity: 124_775.30,
  unrealizedPnl: 254.90,
  dailyPnl: 1_842.70,
  dailyPnlPercent: 1.50,
  totalRoi: 24.52,
  winrate: 68.4,
  profitFactor: 2.14,
  sharpeRatio: 1.87,
  maxDrawdown: 8.3,
  totalTrades: 312,
  openPositions: 4,
  currentRisk: 3.2,
}

// ── Activity Logs ────────────────────────────────────────────
export const mockLogs: ActivityLog[] = [
  { id: 'L001', level: 'SIGNAL', message: 'BUY signal generated — BTC/USDT confidence 82.4%', timestamp: Date.now() - 60_000 },
  { id: 'L002', level: 'SUCCESS', message: 'Order executed — BTC/USDT LONG 0.12 @ 67,200', timestamp: Date.now() - 120_000 },
  { id: 'L003', level: 'INFO', message: 'RSI crossed 50 on ETH/USDT 1H chart', timestamp: Date.now() - 240_000 },
  { id: 'L004', level: 'WARNING', message: 'Volatility elevated on SOL/USDT — risk adjusted', timestamp: Date.now() - 480_000 },
  { id: 'L005', level: 'SUCCESS', message: 'Take profit hit — SOL/USDT SHORT closed +$50.40', timestamp: Date.now() - 600_000 },
  { id: 'L006', level: 'INFO', message: 'Market scan completed — 3 setups identified', timestamp: Date.now() - 720_000 },
  { id: 'L007', level: 'SIGNAL', message: 'SELL signal generated — XRP/USDT confidence 71.2%', timestamp: Date.now() - 900_000 },
  { id: 'L008', level: 'ERROR', message: 'API rate limit reached — retrying in 30s', timestamp: Date.now() - 1_200_000 },
  { id: 'L009', level: 'INFO', message: 'MACD bullish crossover detected — BTC/USDT 4H', timestamp: Date.now() - 1_500_000 },
  { id: 'L010', level: 'SUCCESS', message: 'Portfolio rebalanced — risk within 3.2%', timestamp: Date.now() - 1_800_000 },
]

// ── Bot State ────────────────────────────────────────────────
export const mockBotState: BotState = {
  status: 'RUNNING',
  uptime: 14_400,
  signalsGenerated: 47,
  tradesExecuted: 12,
  lastSignalAt: Date.now() - 60_000,
}

// ── Equity Curve ─────────────────────────────────────────────
function generateEquityCurve(days: number, startValue: number): EquityPoint[] {
  const points: EquityPoint[] = []
  let value = startValue
  const now = Date.now()

  for (let i = days; i >= 0; i--) {
    const change = (Math.random() - 0.42) * value * 0.018
    value = Math.max(value + change, startValue * 0.7)
    points.push({
      time: now - i * 86_400_000,
      value: parseFloat(value.toFixed(2)),
    })
  }
  return points
}

export const mockEquityCurve: EquityPoint[] = generateEquityCurve(60, 100_000)
