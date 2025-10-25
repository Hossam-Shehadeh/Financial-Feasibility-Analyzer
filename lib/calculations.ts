import type { Project, CalculationResults } from "@/types/project"

export function calculateMetrics(project: Project): CalculationResults {
  const { initialInvestment, annualCashFlows, discountRate } = project

  // Calculate Payback Period
  let cumulativeCashFlow = -initialInvestment
  let paybackPeriod: number | string = "Never"

  for (let i = 0; i < annualCashFlows.length; i++) {
    cumulativeCashFlow += annualCashFlows[i]
    if (cumulativeCashFlow >= 0) {
      const previousCumulative = cumulativeCashFlow - annualCashFlows[i]
      const fraction = Math.abs(previousCumulative) / annualCashFlows[i]
      paybackPeriod = i + fraction
      break
    }
  }

  // Calculate NPV
  let npv = -initialInvestment
  for (let i = 0; i < annualCashFlows.length; i++) {
    npv += annualCashFlows[i] / Math.pow(1 + discountRate / 100, i + 1)
  }

  // Calculate ROI
  const totalCashInflows = annualCashFlows.reduce((sum, cf) => sum + cf, 0)
  const roi = ((totalCashInflows - initialInvestment) / initialInvestment) * 100

  // Calculate IRR using Newton-Raphson method
  let irr: number | string = "N/A"
  let guess = 0.1 // Initial guess of 10%
  const maxIterations = 1000
  const tolerance = 0.0001

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    let npvAtGuess = -initialInvestment
    let derivativeNpv = 0

    for (let i = 0; i < annualCashFlows.length; i++) {
      const year = i + 1
      npvAtGuess += annualCashFlows[i] / Math.pow(1 + guess, year)
      derivativeNpv -= (year * annualCashFlows[i]) / Math.pow(1 + guess, year + 1)
    }

    if (Math.abs(npvAtGuess) < tolerance) {
      irr = guess * 100
      break
    }

    if (derivativeNpv === 0) break

    guess = guess - npvAtGuess / derivativeNpv

    if (guess < -0.99) guess = -0.99
    if (guess > 10) break
  }

  return {
    paybackPeriod,
    npv,
    roi,
    irr,
  }
}
