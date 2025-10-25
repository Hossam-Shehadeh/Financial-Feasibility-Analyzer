export interface Project {
  name: string
  initialInvestment: number
  annualCashFlows: number[]
  discountRate: number
  category?: string
  startDate?: string
  riskLevel?: "low" | "medium" | "high"
  confidence?: number
  tags?: string[]
}

export interface CalculationResults {
  paybackPeriod: number | string
  npv: number
  roi: number
  irr: number | string
}

export interface RiskMetrics {
  volatility: number
  sensitivityToDiscount: number
  breakEvenPoint: number
  worstCase: number
  bestCase: number
  probabilityOfSuccess: number
}

export interface Scenario {
  id: string
  name: string
  project: Project
  results: CalculationResults
  color: string
}

export interface TimelineEvent {
  year: number
  cashFlow: number
  cumulativeCashFlow: number
  milestone?: string
}

export interface AiInsight {
  type: "recommendation" | "warning" | "opportunity" | "insight"
  title: string
  description: string
  impact: "high" | "medium" | "low"
  confidence: number
}
