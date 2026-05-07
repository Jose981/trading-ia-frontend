import { motion } from 'framer-motion'
import { BrainCircuit } from 'lucide-react'
import { useTradingStore } from '@/stores/tradingStore'
import './AiPanel.css'

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function getConfidenceClass(c: number) {
  if (c >= 75) return 'high'
  if (c >= 50) return 'medium'
  return 'low'
}

export function AiPanel() {
  const { aiSignal } = useTradingStore()
  const actionClass = aiSignal.action.toLowerCase()

  const metrics = [
    { label: 'Trend',      value: aiSignal.trend },
    { label: 'Risk',       value: aiSignal.risk },
    { label: 'Momentum',   value: `${aiSignal.momentum > 0 ? '+' : ''}${aiSignal.momentum}` },
    { label: 'Volatility', value: `${aiSignal.volatility}%` },
    { label: 'RSI',        value: aiSignal.rsi.toFixed(1) },
    { label: 'MACD',       value: aiSignal.macd.toFixed(1) },
    { label: 'EMA 20',     value: `$${aiSignal.ema20.toLocaleString()}` },
    { label: 'Score',      value: `${aiSignal.score.toFixed(1)}%` },
  ]

  return (
    <div className="ai-panel">
      {/* Header */}
      <div className="ai-panel__header">
        <div className="ai-panel__title">
          <BrainCircuit size={14} />
          AI Signal
        </div>
        <span className="ai-panel__timestamp">{formatTime(aiSignal.generatedAt)}</span>
      </div>

      {/* Main signal */}
      <div className="ai-panel__signal">
        <motion.div
          className={`ai-panel__action ${actionClass}`}
          key={aiSignal.action}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {aiSignal.action}
        </motion.div>

        {/* Confidence bar */}
        <div className="ai-panel__confidence" style={{ width: '100%' }}>
          <div className="ai-panel__confidence-header">
            <span className="ai-panel__confidence-label">Confidence</span>
            <span className="ai-panel__confidence-value">{aiSignal.confidence.toFixed(1)}%</span>
          </div>
          <div className="ai-panel__bar-bg">
            <motion.div
              className={`ai-panel__bar-fill ${getConfidenceClass(aiSignal.confidence)}`}
              initial={{ width: 0 }}
              animate={{ width: `${aiSignal.confidence}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="ai-panel__metrics">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            className="ai-panel__metric"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.25 }}
          >
            <span className="ai-panel__metric-label">{m.label}</span>
            <span className="ai-panel__metric-value">{m.value}</span>
          </motion.div>
        ))}
      </div>

      {/* Prediction */}
      <div className="ai-panel__prediction">
        <span className="ai-panel__prediction-label">Next Prediction</span>
        <span className="ai-panel__prediction-value">
          ${aiSignal.nextPrediction.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  )
}
