import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { useTradingStore } from '@/stores/tradingStore'
import type { LogLevel } from '@/types'
import './ActivityFeed.css'

function formatRelativeTime(ts: number) {
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  return `${Math.floor(diff / 3600)}h ago`
}

function levelClass(level: LogLevel) {
  return `level-${level.toLowerCase()}`
}

export function ActivityFeed() {
  const { logs } = useTradingStore()

  return (
    <div className="activity-feed">
      <div className="activity-feed__header">
        <div className="activity-feed__title">
          <Activity size={14} />
          Activity
        </div>
        <div className="activity-feed__live">
          <span className="status-dot active" />
          Live
        </div>
      </div>

      <div className="activity-feed__list">
        {logs.map((log, index) => (
          <motion.div
            key={log.id}
            className={`activity-feed__item ${levelClass(log.level)}`}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, duration: 0.2 }}
          >
            <div className="activity-feed__dot" />
            <div className="activity-feed__body">
              <div className="activity-feed__message">{log.message}</div>
            </div>
            <div className="activity-feed__time">{formatRelativeTime(log.timestamp)}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
