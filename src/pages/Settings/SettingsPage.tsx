import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, CheckCircle2, XCircle } from 'lucide-react'
import { useSystemStatus } from '@/hooks/useWallet'
import { useApiPermissions } from '@/hooks/useAccount'
import './SettingsPage.css'

const ENDPOINTS = [
  { label: 'Spot Market',  path: '/api/spot/market' },
  { label: 'Futures USDS', path: '/api/futures/usds' },
  { label: 'Account',      path: '/api/account' },
  { label: 'Wallet',       path: '/api/wallet' },
  { label: 'Margin',       path: '/api/margin' },
  { label: 'Earn',         path: '/api/earn' },
  { label: 'Convert',      path: '/api/convert' },
  { label: 'Loans',        path: '/api/loan' },
  { label: 'Algo Trading', path: '/api/algo' },
  { label: 'Options',      path: '/api/options' },
  { label: 'Misc',         path: '/api/misc' },
]

export function SettingsPage() {
  const [apiUrl] = useState(import.meta.env.VITE_API_URL ?? 'http://localhost:8080')
  const { data: status } = useSystemStatus()
  const { data: perms  } = useApiPermissions()

  const permList = perms ? Object.entries(perms).filter(([k]) => k !== 'timestamp' && k !== 'ipRestrict') : []

  return (
    <div className="settings-page">
      <div className="settings-page__grid">
        {/* ── API Configuration ── */}
        <section className="settings-page__section">
          <div className="settings-page__section-header">
            <Settings size={14} />
            <span>Configuración de API</span>
          </div>
          <div className="settings-page__body">
            <div className="settings-page__field">
              <label className="settings-page__label">Backend URL</label>
              <div className="settings-page__value mono">{apiUrl}</div>
            </div>
            <div className="settings-page__field">
              <label className="settings-page__label">Estado del sistema Binance</label>
              {status ? (
                <div className={`settings-page__status-badge ${status.status === 0 ? 'ok' : 'warn'}`}>
                  {status.status === 0 ? 'Operativo' : status.msg}
                </div>
              ) : (
                <span className="settings-page__muted">Comprobando...</span>
              )}
            </div>
          </div>
        </section>

        {/* ── API Permissions ── */}
        <section className="settings-page__section">
          <div className="settings-page__section-header">
            <CheckCircle2 size={14} />
            <span>Permisos API Key</span>
          </div>
          <div className="settings-page__body">
            {permList.length ? (
              permList.map(([key, value]) => (
                <motion.div key={key} className="settings-page__perm-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <span className="settings-page__perm-name">{key}</span>
                  {typeof value === 'boolean' ? (
                    value
                      ? <CheckCircle2 size={14} color="var(--text-success)" />
                      : <XCircle size={14} color="var(--text-danger)" />
                  ) : (
                    <span className="settings-page__perm-value mono">{String(value)}</span>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="settings-page__empty">Sin datos de permisos (requiere API key)</div>
            )}
          </div>
        </section>

        {/* ── Endpoint list ── */}
        <section className="settings-page__section settings-page__section--wide">
          <div className="settings-page__section-header">
            <Settings size={14} />
            <span>Endpoints del backend</span>
          </div>
          <div className="settings-page__endpoint-grid">
            {ENDPOINTS.map((ep) => (
              <div key={ep.path} className="settings-page__endpoint-card">
                <span className="settings-page__endpoint-label">{ep.label}</span>
                <span className="settings-page__endpoint-path mono">{apiUrl}{ep.path}/*</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
