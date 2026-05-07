import { motion } from 'framer-motion'
import { Coins, Percent, TrendingUp, Loader2 } from 'lucide-react'
import { useSimpleEarnProducts, useSimpleEarnPositions, useEthStakingBalance, useSolStakingBalance, useDualPositions, useDualProducts } from '@/hooks/useEarn'
import './EarnPage.css'

export function EarnPage() {
  const { data: simpleProducts, isLoading: productsLoading } = useSimpleEarnProducts()
  const { data: simplePositions, isLoading: positionsLoading } = useSimpleEarnPositions()
  const { data: ethBalance }  = useEthStakingBalance()
  const { data: solBalance }  = useSolStakingBalance()
  const { data: dualProducts } = useDualProducts()
  const { data: dualPositions } = useDualPositions()

  return (
    <div className="earn-page">
      {/* ── Staking balances ── */}
      <div className="earn-page__staking-row">
        <div className="earn-page__staking-card">
          <div className="earn-page__staking-header">
            <span className="earn-page__staking-icon eth">Ξ</span>
            <span>ETH Staking</span>
          </div>
          {ethBalance ? (
            <>
              <span className="earn-page__staking-balance">{parseFloat(ethBalance.holdings).toFixed(6)} ETH</span>
              <span className="earn-page__staking-sub">
                Profit total: +{parseFloat(ethBalance.totalProfit).toFixed(8)} ETH
              </span>
              {parseFloat(ethBalance.redeemingAmt) > 0 && (
                <span className="earn-page__staking-redeeming">
                  Retirando: {ethBalance.redeemingAmt}
                </span>
              )}
            </>
          ) : (
            <span className="earn-page__empty">Sin posición en staking ETH</span>
          )}
        </div>

        <div className="earn-page__staking-card">
          <div className="earn-page__staking-header">
            <span className="earn-page__staking-icon sol">◎</span>
            <span>SOL Staking</span>
          </div>
          {solBalance ? (
            <>
              <span className="earn-page__staking-balance">{parseFloat(solBalance.holdings).toFixed(6)} SOL</span>
              <span className="earn-page__staking-sub">
                Profit total: +{parseFloat(solBalance.totalProfit).toFixed(8)} SOL
              </span>
            </>
          ) : (
            <span className="earn-page__empty">Sin posición en staking SOL</span>
          )}
        </div>
      </div>

      <div className="earn-page__grid">
        {/* ── Simple Earn Positions ── */}
        <section className="earn-page__section">
          <div className="earn-page__section-header">
            <Coins size={14} />
            <span>Mis posiciones Simple Earn</span>
            {positionsLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="earn-page__list">
            {positionsLoading ? (
              <div className="earn-page__empty">Cargando...</div>
            ) : simplePositions?.rows?.length ? (
              simplePositions.rows.map((pos, i) => (
                <motion.div
                  key={pos.productId}
                  className="earn-page__position-row"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="earn-page__asset">{pos.asset}</span>
                  <span className="earn-page__amount">{parseFloat(pos.amount).toFixed(6)}</span>
                  <span className="earn-page__apy positive">
                    {(parseFloat(pos.latestAnnualPercentageRate) * 100).toFixed(2)}% APY
                  </span>
                  <span className="earn-page__reward">
                    +{parseFloat(pos.cumulativeTotalReward).toFixed(8)} {pos.rewardAsset}
                  </span>
                </motion.div>
              ))
            ) : (
              <div className="earn-page__empty">Sin posiciones Simple Earn activas</div>
            )}
          </div>
        </section>

        {/* ── Simple Earn Products ── */}
        <section className="earn-page__section">
          <div className="earn-page__section-header">
            <Percent size={14} />
            <span>Productos Simple Earn disponibles</span>
            {productsLoading && <Loader2 size={13} className="spin" />}
          </div>
          <div className="earn-page__list">
            {productsLoading ? (
              <div className="earn-page__empty">Cargando...</div>
            ) : simpleProducts?.rows?.slice(0, 15).map((p, i) => (
              <motion.div
                key={p.productId}
                className="earn-page__product-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
              >
                <span className="earn-page__asset">{p.asset}</span>
                <span className="earn-page__apy positive">
                  {(parseFloat(p.latestAnnualPercentageRate) * 100).toFixed(2)}% APY
                </span>
                <div className="earn-page__product-flags">
                  {p.canPurchase && <span className="earn-page__flag buy">Comprar</span>}
                  {p.hot && <span className="earn-page__flag hot">🔥</span>}
                  {p.isSoldOut && <span className="earn-page__flag sold">Agotado</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Dual Investment Positions ── */}
        <section className="earn-page__section">
          <div className="earn-page__section-header">
            <TrendingUp size={14} />
            <span>Dual Investment — Posiciones activas</span>
          </div>
          <div className="earn-page__list">
            {dualPositions?.list?.length ? (
              dualPositions.list.map((pos, i) => (
                <motion.div key={pos.id} className="earn-page__position-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <span className="earn-page__asset">{pos.investCoin}</span>
                  <span className="earn-page__amount">{parseFloat(pos.purchasedAmt).toFixed(4)}</span>
                  <span className="earn-page__apy positive">{(parseFloat(pos.apyRate) * 100).toFixed(2)}% APY</span>
                  <span className="earn-page__dual-delivery">
                    {new Date(pos.deliveryDate).toLocaleDateString('es-ES')}
                  </span>
                </motion.div>
              ))
            ) : (
              <div className="earn-page__empty">Sin posiciones Dual Investment activas</div>
            )}
          </div>
        </section>

        {/* ── Dual Investment Products ── */}
        <section className="earn-page__section">
          <div className="earn-page__section-header">
            <TrendingUp size={14} />
            <span>Dual Investment — Productos</span>
          </div>
          <div className="earn-page__list">
            {dualProducts?.list?.slice(0, 10).map((p, i) => (
              <motion.div key={p.id} className="earn-page__product-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                <span className="earn-page__asset">{p.investCoin}/{p.exercisedCoin}</span>
                <span className="earn-page__target">Target: ${parseFloat(p.targetPrice).toLocaleString('en-US')}</span>
                <span className="earn-page__apy positive">{(parseFloat(p.apyRate) * 100).toFixed(2)}% APY</span>
                <span className="earn-page__dual-duration">{p.duration}d</span>
              </motion.div>
            )) ?? <div className="earn-page__empty">Sin productos disponibles</div>}
          </div>
        </section>
      </div>
    </div>
  )
}
