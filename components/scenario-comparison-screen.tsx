"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { calculateMetrics } from "@/lib/calculations"
import type { Project, Scenario } from "@/types/project"
import { Plus, X, TrendingUp } from "lucide-react"

interface ScenarioComparisonScreenProps {
  projects: Project[]
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function ScenarioComparisonScreen({ projects }: ScenarioComparisonScreenProps) {
  const [scenarios, setScenarios] = useState<Scenario[]>([])
  const [selectedProject, setSelectedProject] = useState<string>("")

  const colors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500", "bg-pink-500"]

  const addScenario = () => {
    if (!selectedProject || scenarios.length >= 5) return

    const project = projects.find((p) => p.name === selectedProject)
    if (!project) return

    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: `${project.name} - Scenario ${scenarios.length + 1}`,
      project: { ...project },
      results: calculateMetrics(project),
      color: colors[scenarios.length % colors.length],
    }

    setScenarios([...scenarios, newScenario])
  }

  const removeScenario = (id: string) => {
    setScenarios(scenarios.filter((s) => s.id !== id))
  }

  const updateScenario = (id: string, field: keyof Project, value: any) => {
    setScenarios(
      scenarios.map((scenario) => {
        if (scenario.id === id) {
          const updatedProject = { ...scenario.project, [field]: value }
          return {
            ...scenario,
            project: updatedProject,
            results: calculateMetrics(updatedProject),
          }
        }
        return scenario
      }),
    )
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Scenario Comparison
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Compare different investment scenarios side-by-side</p>
        </div>

        {/* Add Scenario */}
        <Card className="p-6 mb-8">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">Select Project</label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
              >
                <option value="">Choose a project...</option>
                {projects.map((project, index) => (
                  <option key={index} value={project.name}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <Button onClick={addScenario} disabled={!selectedProject || scenarios.length >= 5}>
              <Plus className="h-4 w-4 mr-2" />
              Add Scenario
            </Button>
          </div>
          {scenarios.length >= 5 && <p className="text-sm text-orange-600 mt-2">Maximum 5 scenarios reached</p>}
        </Card>

        {/* Scenarios Grid */}
        {scenarios.length === 0 ? (
          <Card className="p-12 text-center">
            <TrendingUp className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-bold mb-2">No Scenarios Yet</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Add scenarios above to start comparing different investment options
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {scenarios.map((scenario) => (
              <Card key={scenario.id} className="p-6 relative">
                {/* Remove button */}
                <Button
                  onClick={() => removeScenario(scenario.id)}
                  size="icon"
                  variant="ghost"
                  className="absolute top-2 right-2"
                >
                  <X className="h-4 w-4" />
                </Button>

                {/* Scenario header */}
                <div className={`${scenario.color} text-white p-4 rounded-lg mb-4`}>
                  <h3 className="font-bold text-lg mb-1">{scenario.name}</h3>
                  <p className="text-sm opacity-90">
                    ${scenario.project.initialInvestment.toLocaleString()} investment
                  </p>
                </div>

                {/* Editable fields */}
                <div className="space-y-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Discount Rate (%)</label>
                    <input
                      type="number"
                      value={scenario.project.discountRate}
                      onChange={(e) => updateScenario(scenario.id, "discountRate", Number.parseFloat(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Initial Investment ($)</label>
                    <input
                      type="number"
                      value={scenario.project.initialInvestment}
                      onChange={(e) =>
                        updateScenario(scenario.id, "initialInvestment", Number.parseFloat(e.target.value))
                      }
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm"
                    />
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">NPV</span>
                    <span className={`font-bold ${scenario.results.npv > 0 ? "text-green-600" : "text-red-600"}`}>
                      ${scenario.results.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">ROI</span>
                    <span className="font-bold">
                      {typeof scenario.results.roi === "number" ? `${scenario.results.roi.toFixed(1)}%` : "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">IRR</span>
                    <span className="font-bold">
                      {typeof scenario.results.irr === "number" ? `${scenario.results.irr.toFixed(1)}%` : "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Payback</span>
                    <span className="font-bold">
                      {typeof scenario.results.paybackPeriod === "number"
                        ? `${scenario.results.paybackPeriod.toFixed(1)} years`
                        : "Never"}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Comparison Summary */}
        {scenarios.length > 1 && (
          <Card className="p-6 mt-8">
            <h3 className="text-xl font-bold mb-4">Comparison Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Best NPV</p>
                <p className="font-bold text-lg">
                  {scenarios.reduce((best, s) => (s.results.npv > best.results.npv ? s : best)).name}
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Best ROI</p>
                <p className="font-bold text-lg">
                  {
                    scenarios.reduce((best, s) => {
                      const bestROI = typeof best.results.roi === "number" ? best.results.roi : Number.NEGATIVE_INFINITY
                      const sROI = typeof s.results.roi === "number" ? s.results.roi : Number.NEGATIVE_INFINITY
                      return sROI > bestROI ? s : best
                    }).name
                  }
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Fastest Payback</p>
                <p className="font-bold text-lg">
                  {scenarios
                    .filter((s) => typeof s.results.paybackPeriod === "number")
                    .reduce((best, s) => {
                      const bestPB =
                        typeof best.results.paybackPeriod === "number"
                          ? best.results.paybackPeriod
                          : Number.POSITIVE_INFINITY
                      const sPB =
                        typeof s.results.paybackPeriod === "number" ? s.results.paybackPeriod : Number.POSITIVE_INFINITY
                      return sPB < bestPB ? s : best
                    }, scenarios[0])?.name || "None"}
                </p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Lowest Investment</p>
                <p className="font-bold text-lg">
                  {
                    scenarios.reduce((best, s) =>
                      s.project.initialInvestment < best.project.initialInvestment ? s : best,
                    ).name
                  }
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
