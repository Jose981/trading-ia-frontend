import { motion } from 'framer-motion'
import { DollarSign, Coins, Loader2, Clock, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import { useAccountBalances } from '@/hooks/useAccount'
import { useWalletCoins, useDepositHistory, useWithdrawHistory, useSystemStatus } from '@/hooks/useWallet'
import './WalletPage.css'

export function WalletPage() {
  const { data: balances, isLoading: balancesLoading } = useAccountBalances()
  const { data: coins,    isLoading: coinsLoading }    = useWalletCoins()
  const { data: deposits, isLoading: depositsLoading } = useDepositHistory()
  const { data: withdraws }                             = useWithdrawHistory()
  const { data: status }                               = useSystemStatus()

  const systemOk = status?.status === 0

  return (
    <div className="wallet-page">
      {/* ── System status ── */}
      <div className="wallet-page__status-bar">
        <span className={`wallet-page__system-badge ${systemOk ? 'ok' : 'degraded'}`}>
          {systemOk ? '● Sistema operativo' : '⚠ Sistema degradado'}
        </span>
        <span className="wallet-page__system-msg">{status?.msg ?? 'Cargando...'}</span>
      </div>

      <div className="wallet-page__grid">
        {/* ── Balances ── */}
        <section className="wallet-page__section">
          <div className="wallet-page__section-header">
            <Coins size={15} />
            <span>Balances de cuenta</span>
            {balancesLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="wallet-page__balances">
            {balancesLoading ? (
              <div className="wallet-page__placeholder">Cargando balances...</div>
            ) : balances && balances.length > 0 ? (
              balances.map((b, i) => (
                <motion.div
                  key={b.asset}
                  className="wallet-page__balance-row"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                >
                  <span className="wallet-page__asset">{b.asset}</span>
                  <span className="wallet-page__free">{parseFloat(b.free).toFixed(6)}</span>
                  {parseFloat(b.locked) > 0 && (
                    <span className="wallet-page__locked">🔒 {parseFloat(b.locked).toFixed(6)}</span>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="wallet-page__placeholder">Sin balances disponibles</div>
            )}
          </div>
        </section>

        {/* ── Coins ── */}
        <section className="wallet-page__section">
          <div className="wallet-page__section-header">
            <DollarSign size={15} />
            <span>Monedas disponibles</span>
            {coinsLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="wallet-page__coins">
            {coinsLoading ? (
              <div className="wallet-page__placeholder">Cargando monedas...</div>
            ) : coins && coins.length > 0 ? (
              coins.slice(0, 30).map((coin) => (
                <div key={coin.coin} className="wallet-page__coin-row">
                  <span className="wallet-page__asset">{coin.coin}</span>
                  <span className="wallet-page__coin-name">{coin.name}</span>
                  <span className="wallet-page__free">{parseFloat(coin.free).toFixed(6)}</span>
                  <div className="wallet-page__coin-flags">
                    {coin.depositAllEnable && (
                      <span className="wallet-page__flag deposit" title="Depósito habilitado">↓</span>
                    )}
                    {coin.withdrawAllEnable && (
                      <span className="wallet-page__flag withdraw" title="Retiro habilitado">↑</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="wallet-page__placeholder">Sin monedas disponibles</div>
            )}
          </div>
        </section>

        {/* ── Deposit history ── */}
        <section className="wallet-page__section">
          <div className="wallet-page__section-header">
            <ArrowDownToLine size={15} />
            <span>Historial de depósitos</span>
            {depositsLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="wallet-page__history">
            {deposits && deposits.length > 0 ? (
              deposits.slice(0, 10).map((dep) => (
                <div key={dep.id} className="wallet-page__history-row">
                  <span className="wallet-page__history-asset">{dep.coin}</span>
                  <span className="wallet-page__history-amount positive">+{dep.amount}</span>
                  <span className="wallet-page__history-net">{dep.network}</span>
                  <span className="wallet-page__history-time">
                    <Clock size={10} />
                    {new Date(dep.insertTime).toLocaleDateString('es-ES')}
                  </span>
                </div>
              ))
            ) : (
              <div className="wallet-page__placeholder">Sin depósitos recientes</div>
            )}
          </div>
        </section>

        {/* ── Withdraw history ── */}
        <section className="wallet-page__section">
          <div className="wallet-page__section-header">
            <ArrowUpFromLine size={15} />
            <span>Historial de retiros</span>
          </div>
          <div className="wallet-page__history">
            {withdraws && withdraws.length > 0 ? (
              withdraws.slice(0, 10).map((w) => (
                <div key={w.id} className="wallet-page__history-row">
                  <span className="wallet-page__history-asset">{w.coin}</span>
                  <span className="wallet-page__history-amount negative">-{w.amount}</span>
                  <span className="wallet-page__history-fee">fee: {w.transactionFee}</span>
                  <span className="wallet-page__history-time">
                    <Clock size={10} />
                    {w.applyTime.split(' ')[0]}
                  </span>
                </div>
              ))
            ) : (
              <div className="wallet-page__placeholder">Sin retiros recientes</div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
