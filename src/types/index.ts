/* ═══════════════════════════════════════════
   TRADING IA — CORE TYPES
═══════════════════════════════════════════ */

// ── Market ──────────────────────────────
export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Ticker {
  symbol: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
}

export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1d' | '1w';
export type Market = 'BTC/USDT' | 'ETH/USDT' | 'SOL/USDT' | 'BNB/USDT' | 'XRP/USDT';

// ── AI Signal ──────────────────────────
export type SignalAction = 'BUY' | 'SELL' | 'HOLD';
export type TrendDirection = 'BULLISH' | 'BEARISH' | 'NEUTRAL';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface AiSignal {
  action: SignalAction;
  confidence: number;          // 0–100
  trend: TrendDirection;
  risk: RiskLevel;
  momentum: number;            // -100 to 100
  score: number;               // 0–100 probability score
  volatility: number;          // 0–100
  nextPrediction: number;      // predicted price
  rsi: number;
  macd: number;
  ema20: number;
  ema50: number;
  generatedAt: number;         // timestamp
}

// ── Trade ──────────────────────────────
export type TradeStatus = 'OPEN' | 'CLOSED' | 'PENDING' | 'CANCELLED';
export type TradeDirection = 'LONG' | 'SHORT';

export interface Trade {
  id: string;
  asset: string;
  direction: TradeDirection;
  entry: number;
  currentPrice: number;
  positionSize: number;
  positionValue: number;
  roi: number;
  pnl: number;
  stopLoss: number;
  takeProfit: number;
  status: TradeStatus;
  openedAt: number;
  closedAt?: number;
  leverage: number;
}

// ── Portfolio Stats ─────────────────────
export interface PortfolioStats {
  balance: number;
  equity: number;
  unrealizedPnl: number;
  dailyPnl: number;
  dailyPnlPercent: number;
  totalRoi: number;
  winrate: number;
  profitFactor: number;
  sharpeRatio: number;
  maxDrawdown: number;
  totalTrades: number;
  openPositions: number;
  currentRisk: number;
}

// ── Activity Log ────────────────────────
export type LogLevel = 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR' | 'SIGNAL';

export interface ActivityLog {
  id: string;
  level: LogLevel;
  message: string;
  timestamp: number;
  data?: Record<string, unknown>;
}

// ── Bot State ───────────────────────────
export type BotStatus = 'RUNNING' | 'STOPPED' | 'PAUSED' | 'ERROR';

export interface BotState {
  status: BotStatus;
  uptime: number;
  signalsGenerated: number;
  tradesExecuted: number;
  lastSignalAt?: number;
}

// ── Equity Curve ────────────────────────
export interface EquityPoint {
  time: number;
  value: number;
}
