"use client"

import { Card } from "@/components/ui/card"
import { calculateMetrics } from "@/lib/calculations"
import { generateAiInsights } from "@/lib/ai-insights"
import type { Project } from "@/types/project"
import { Sparkles, AlertTriangle, TrendingUp, Lightbulb, Target } from "lucide-react"

interface AiInsightsScreenProps {
  projects: Project[]
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function AiInsightsScreen({ projects }: AiInsightsScreenProps) {
  if (projects.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <Card className="p-12 text-center max-w-md">
          <Sparkles className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">No Data for Analysis</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add projects in the Data Input screen to receive AI-powered insights.
          </p>
        </Card>
      </div>
    )
  }

  const projectsWithResults = projects.map((project) => ({
    project,
    results: calculateMetrics(project),
  }))

  const insights = generateAiInsights(projectsWithResults)

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "recommendation":
        return Target
      case "warning":
        return AlertTriangle
      case "opportunity":
        return TrendingUp
      default:
        return Lightbulb
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "recommendation":
        return "blue"
      case "warning":
        return "red"
      case "opportunity":
        return "green"
      default:
        return "purple"
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
            <Sparkles className="h-10 w-10 text-purple-600" />
            AI-Powered Insights
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Smart recommendations and analysis based on your investment data
          </p>
        </div>

        {/* Portfolio Summary */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <h2 className="text-xl font-bold mb-4">Portfolio Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Projects</p>
              <p className="text-2xl font-bold">{projects.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Profitable Projects</p>
              <p className="text-2xl font-bold text-green-600">
                {projectsWithResults.filter((p) => p.results.npv > 0).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Investment</p>
              <p className="text-2xl font-bold">
                ${projects.reduce((sum, p) => sum + p.initialInvestment, 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total NPV</p>
              <p
                className={`text-2xl font-bold ${projectsWithResults.reduce((sum, p) => sum + p.results.npv, 0) > 0 ? "text-green-600" : "text-red-600"}`}
              >
                $
                {projectsWithResults
                  .reduce((sum, p) => sum + p.results.npv, 0)
                  .toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
        </Card>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {insights.map((insight, index) => {
            const Icon = getInsightIcon(insight.type)
            const color = getInsightColor(insight.type)

            return (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${color}-100 dark:bg-${color}-900/30`}>
                    <Icon className={`h-6 w-6 text-${color}-600`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold">{insight.title}</h3>
                      <div
                        className={`px-2 py-1 rounded text-xs font-semibold bg-${color}-100 text-${color}-700 dark:bg-${color}-900 dark:text-${color}-300`}
                      >
                        {insight.impact.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{insight.description}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full bg-${color}-500`}
                          style={{ width: `${insight.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        {(insight.confidence * 100).toFixed(0)}% confidence
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Action Items */}
        <Card className="p-6 mt-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-blue-600" />
            Recommended Actions
          </h2>
          <div className="space-y-3">
            {insights
              .filter((i) => i.type === "recommendation")
              .map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{insight.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{insight.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
