"use client"

import { Card } from "@/components/ui/card"
import { calculateMetrics } from "@/lib/calculations"
import { calculateRiskMetrics } from "@/lib/risk-calculations"
import type { Project } from "@/types/project"
import { TrendingUp, TrendingDown, DollarSign, Target, AlertCircle, CheckCircle } from "lucide-react"

interface PortfolioDashboardProps {
  projects: Project[]
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function PortfolioDashboard({ projects, darkMode }: PortfolioDashboardProps) {
  if (projects.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <Card className="p-12 text-center max-w-md">
          <AlertCircle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">No Projects Yet</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add projects in the Data Input screen to see your portfolio dashboard.
          </p>
        </Card>
      </div>
    )
  }

  // Calculate portfolio metrics
  const portfolioMetrics = projects.map((project) => ({
    project,
    results: calculateMetrics(project),
    risk: calculateRiskMetrics(project),
  }))

  const totalInvestment = projects.reduce((sum, p) => sum + p.initialInvestment, 0)
  const totalNPV = portfolioMetrics.reduce((sum, m) => sum + m.results.npv, 0)
  const avgROI =
    portfolioMetrics.reduce((sum, m) => sum + (typeof m.results.roi === "number" ? m.results.roi : 0), 0) /
    projects.length
  const positiveNPVCount = portfolioMetrics.filter((m) => m.results.npv > 0).length

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Portfolio Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Overview of all your investment projects</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Total Investment</span>
              <DollarSign className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold">${totalInvestment.toLocaleString()}</p>
            <p className="text-xs opacity-75 mt-1">{projects.length} projects</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Total NPV</span>
              <TrendingUp className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold">${totalNPV.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            <p className="text-xs opacity-75 mt-1">{positiveNPVCount} profitable</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Average ROI</span>
              <Target className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold">{avgROI.toFixed(1)}%</p>
            <p className="text-xs opacity-75 mt-1">Across portfolio</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">Success Rate</span>
              <CheckCircle className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold">{((positiveNPVCount / projects.length) * 100).toFixed(0)}%</p>
            <p className="text-xs opacity-75 mt-1">Positive NPV</p>
          </Card>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {portfolioMetrics.map(({ project, results, risk }, index) => {
            const isPositive = results.npv > 0
            const healthScore = Math.min(100, Math.max(0, 50 + (results.npv / totalInvestment) * 100))

            return (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{project.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Investment: ${project.initialInvestment.toLocaleString()}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isPositive
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {isPositive ? "Profitable" : "Loss"}
                  </div>
                </div>

                {/* Health Score */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Health Score</span>
                    <span className="text-sm font-bold">{healthScore.toFixed(0)}/100</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        healthScore > 70 ? "bg-green-500" : healthScore > 40 ? "bg-yellow-500" : "bg-red-500"
                      }`}
                      style={{ width: `${healthScore}%` }}
                    />
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">NPV</p>
                    <p className={`text-lg font-bold ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      ${results.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">ROI</p>
                    <p className="text-lg font-bold">
                      {typeof results.roi === "number" ? `${results.roi.toFixed(1)}%` : "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">IRR</p>
                    <p className="text-lg font-bold">
                      {typeof results.irr === "number" ? `${results.irr.toFixed(1)}%` : "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Payback</p>
                    <p className="text-lg font-bold">
                      {typeof results.paybackPeriod === "number" ? `${results.paybackPeriod.toFixed(1)}y` : "Never"}
                    </p>
                  </div>
                </div>

                {/* Risk Indicator */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Risk Level</span>
                    <div className="flex items-center gap-2">
                      {risk.volatility > 0.3 ? (
                        <>
                          <TrendingDown className="h-4 w-4 text-red-500" />
                          <span className="text-sm font-semibold text-red-600">High</span>
                        </>
                      ) : risk.volatility > 0.15 ? (
                        <>
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-semibold text-yellow-600">Medium</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-semibold text-green-600">Low</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
