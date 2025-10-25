import type { Project, RiskMetrics } from "@/types/project"
import { calculateMetrics } from "./calculations"

export function calculateRiskMetrics(project: Project): RiskMetrics {
  const { initialInvestment, annualCashFlows, discountRate } = project
  const baseResults = calculateMetrics(project)

  // Calculate volatility (coefficient of variation of cash flows)
  const mean = annualCashFlows.reduce((sum, cf) => sum + cf, 0) / annualCashFlows.length
  const variance = annualCashFlows.reduce((sum, cf) => sum + Math.pow(cf - mean, 2), 0) / annualCashFlows.length
  const stdDev = Math.sqrt(variance)
  const volatility = mean !== 0 ? Math.abs(stdDev / mean) : 0

  // Calculate sensitivity to discount rate
  const higherRate = { ...project, discountRate: discountRate + 1 }
  const higherRateNPV = calculateMetrics(higherRate).npv
  const sensitivityToDiscount =
    baseResults.npv !== 0 ? Math.abs((higherRateNPV - baseResults.npv) / baseResults.npv) : 0

  // Calculate break-even point
  let cumulativeCashFlow = -initialInvestment
  let breakEvenPoint = annualCashFlows.length
  for (let i = 0; i < annualCashFlows.length; i++) {
    cumulativeCashFlow += annualCashFlows[i]
    if (cumulativeCashFlow >= 0) {
      breakEvenPoint = i + 1
      break
    }
  }

  // Calculate worst and best case scenarios (±1 std dev)
  const worstCaseCashFlows = annualCashFlows.map((cf) => cf - stdDev)
  const bestCaseCashFlows = annualCashFlows.map((cf) => cf + stdDev)

  const worstCase = calculateMetrics({ ...project, annualCashFlows: worstCaseCashFlows }).npv
  const bestCase = calculateMetrics({ ...project, annualCashFlows: bestCaseCashFlows }).npv

  // Calculate probability of success (simplified model based on NPV and volatility)
  const probabilityOfSuccess = baseResults.npv > 0 ? Math.max(0.5, 1 - volatility) : Math.min(0.5, volatility)

  return {
    volatility,
    sensitivityToDiscount,
    breakEvenPoint,
    worstCase,
    bestCase,
    probabilityOfSuccess,
  }
}
