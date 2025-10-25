"use client"

import { Card } from "@/components/ui/card"
import { calculateMetrics } from "@/lib/calculations"
import { calculateRiskMetrics } from "@/lib/risk-calculations"
import type { Project } from "@/types/project"
import { AlertTriangle, TrendingUp, TrendingDown, Shield } from "lucide-react"

interface RiskAssessmentScreenProps {
  projects: Project[]
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function RiskAssessmentScreen({ projects }: RiskAssessmentScreenProps) {
  if (projects.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <Card className="p-12 text-center max-w-md">
          <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">No Projects to Assess</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add projects in the Data Input screen to see risk assessments.
          </p>
        </Card>
      </div>
    )
  }

  const projectRisks = projects.map((project) => ({
    project,
    results: calculateMetrics(project),
    risk: calculateRiskMetrics(project),
  }))

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Risk Assessment
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Comprehensive risk analysis for your investment projects</p>
        </div>

        {/* Risk Matrix */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Risk-Return Matrix</h2>
          <div className="relative h-96 bg-gradient-to-br from-green-50 via-yellow-50 to-red-50 dark:from-green-900/10 dark:via-yellow-900/10 dark:to-red-900/10 rounded-lg p-4">
            {/* Axes labels */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-medium text-gray-600 dark:text-gray-400">
              Risk Level
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 text-sm font-medium text-gray-600 dark:text-gray-400">
              Expected Return (NPV)
            </div>

            {/* Quadrant labels */}
            <div className="absolute top-4 right-4 text-xs font-semibold text-red-600 dark:text-red-400">High Risk</div>
            <div className="absolute bottom-4 left-4 text-xs font-semibold text-green-600 dark:text-green-400">
              Low Risk
            </div>

            {/* Plot projects */}
            {projectRisks.map(({ project, results, risk }, index) => {
              const maxNPV = Math.max(...projectRisks.map((pr) => Math.abs(pr.results.npv)))
              const x = (results.npv / maxNPV) * 40 + 50 // Center at 50%, scale to ±40%
              const y = 100 - risk.volatility * 100 // Invert Y axis

              return (
                <div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <div
                    className={`w-4 h-4 rounded-full ${
                      risk.volatility > 0.3 ? "bg-red-500" : risk.volatility > 0.15 ? "bg-yellow-500" : "bg-green-500"
                    } shadow-lg cursor-pointer hover:scale-150 transition-transform`}
                  />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    <div className="font-bold">{project.name}</div>
                    <div>NPV: ${results.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                    <div>Risk: {(risk.volatility * 100).toFixed(1)}%</div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Detailed Risk Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectRisks.map(({ project, results, risk }, index) => {
            const riskLevel = risk.volatility > 0.3 ? "high" : risk.volatility > 0.15 ? "medium" : "low"
            const riskColor = riskLevel === "high" ? "red" : riskLevel === "medium" ? "yellow" : "green"

            return (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{project.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      ${project.initialInvestment.toLocaleString()} investment
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold bg-${riskColor}-100 text-${riskColor}-700 dark:bg-${riskColor}-900 dark:text-${riskColor}-300`}
                  >
                    {riskLevel.toUpperCase()} RISK
                  </div>
                </div>

                {/* Risk Metrics */}
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        Volatility
                      </span>
                      <span className="text-sm font-bold">{(risk.volatility * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-${riskColor}-500`}
                        style={{ width: `${Math.min(100, risk.volatility * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium flex items-center gap-2">
                        <TrendingDown className="h-4 w-4" />
                        Worst Case NPV
                      </span>
                      <span className={`text-sm font-bold ${risk.worstCase < 0 ? "text-red-600" : "text-green-600"}`}>
                        ${risk.worstCase.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Best Case NPV
                      </span>
                      <span className="text-sm font-bold text-green-600">
                        ${risk.bestCase.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Break-Even Point</span>
                      <span className="text-sm font-bold">{risk.breakEvenPoint.toFixed(1)} years</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Success Probability</span>
                      <span className="text-sm font-bold">{(risk.probabilityOfSuccess * 100).toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                        style={{ width: `${risk.probabilityOfSuccess * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Sensitivity to Discount Rate</span>
                      <span className="text-sm font-bold">{(risk.sensitivityToDiscount * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                {/* Risk Recommendation */}
                <div
                  className={`mt-4 p-4 rounded-lg bg-${riskColor}-50 dark:bg-${riskColor}-900/20 border border-${riskColor}-200 dark:border-${riskColor}-800`}
                >
                  <p className="text-sm font-medium mb-1">Risk Assessment</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {riskLevel === "high" &&
                      "High volatility detected. Consider diversification or risk mitigation strategies."}
                    {riskLevel === "medium" && "Moderate risk level. Monitor key performance indicators closely."}
                    {riskLevel === "low" && "Low risk profile. Stable investment with predictable returns."}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
