"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Moon, Sun } from "lucide-react"
import type { Project } from "@/types/project"
import { calculateMetrics } from "@/lib/calculations"
import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"

Chart.register(...registerables)

interface AnalysisScreenProps {
  projects: Project[]
  onNext: () => void
  onBack: () => void
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function AnalysisScreen({ projects, onNext, onBack, darkMode, toggleDarkMode }: AnalysisScreenProps) {
  const paybackChartRef = useRef<HTMLCanvasElement>(null)
  const npvChartRef = useRef<HTMLCanvasElement>(null)
  const roiChartRef = useRef<HTMLCanvasElement>(null)
  const cashFlowChartRef = useRef<HTMLCanvasElement>(null)
  const comparisonChartRef = useRef<HTMLCanvasElement>(null)

  const results = projects.map((p) => calculateMetrics(p))

  useEffect(() => {
    const charts: Chart[] = []

    // Payback Period Chart
    if (paybackChartRef.current) {
      const ctx = paybackChartRef.current.getContext("2d")
      if (ctx) {
        charts.push(
          new Chart(ctx, {
            type: "bar",
            data: {
              labels: projects.map((p) => p.name),
              datasets: [
                {
                  label: "Payback Period (Years)",
                  data: results.map((r) => (typeof r.paybackPeriod === "number" ? r.paybackPeriod : 0)),
                  backgroundColor: "rgba(59, 130, 246, 0.8)",
                  borderColor: "rgba(59, 130, 246, 1)",
                  borderWidth: 2,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
              },
            },
          }),
        )
      }
    }

    // NPV Chart
    if (npvChartRef.current) {
      const ctx = npvChartRef.current.getContext("2d")
      if (ctx) {
        charts.push(
          new Chart(ctx, {
            type: "bar",
            data: {
              labels: projects.map((p) => p.name),
              datasets: [
                {
                  label: "NPV ($)",
                  data: results.map((r) => r.npv),
                  backgroundColor: results.map((r) =>
                    r.npv >= 0 ? "rgba(34, 197, 94, 0.8)" : "rgba(239, 68, 68, 0.8)",
                  ),
                  borderColor: results.map((r) => (r.npv >= 0 ? "rgba(34, 197, 94, 1)" : "rgba(239, 68, 68, 1)")),
                  borderWidth: 2,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
              },
            },
          }),
        )
      }
    }

    // ROI Chart
    if (roiChartRef.current) {
      const ctx = roiChartRef.current.getContext("2d")
      if (ctx) {
        charts.push(
          new Chart(ctx, {
            type: "bar",
            data: {
              labels: projects.map((p) => p.name),
              datasets: [
                {
                  label: "ROI (%)",
                  data: results.map((r) => r.roi),
                  backgroundColor: "rgba(168, 85, 247, 0.8)",
                  borderColor: "rgba(168, 85, 247, 1)",
                  borderWidth: 2,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
              },
            },
          }),
        )
      }
    }

    // Cash Flow Chart
    if (cashFlowChartRef.current && projects.length > 0) {
      const ctx = cashFlowChartRef.current.getContext("2d")
      if (ctx) {
        const maxYears = Math.max(...projects.map((p) => p.annualCashFlows.length))
        const colors = [
          "rgba(59, 130, 246, 0.8)",
          "rgba(168, 85, 247, 0.8)",
          "rgba(34, 197, 94, 0.8)",
          "rgba(251, 146, 60, 0.8)",
        ]

        charts.push(
          new Chart(ctx, {
            type: "line",
            data: {
              labels: Array.from({ length: maxYears }, (_, i) => `Year ${i + 1}`),
              datasets: projects.map((p, i) => ({
                label: p.name,
                data: p.annualCashFlows,
                borderColor: colors[i % colors.length],
                backgroundColor: colors[i % colors.length].replace("0.8", "0.2"),
                tension: 0.4,
                fill: true,
              })),
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: true, position: "top" },
              },
            },
          }),
        )
      }
    }

    // Comparison Radar Chart
    if (comparisonChartRef.current && projects.length > 0) {
      const ctx = comparisonChartRef.current.getContext("2d")
      if (ctx) {
        const normalize = (value: number, min: number, max: number) => {
          return max === min ? 50 : ((value - min) / (max - min)) * 100
        }

        const paybacks = results.map((r) => (typeof r.paybackPeriod === "number" ? r.paybackPeriod : 0))
        const npvs = results.map((r) => r.npv)
        const rois = results.map((r) => r.roi)
        const irrs = results.map((r) => (typeof r.irr === "number" ? r.irr : 0))

        const colors = [
          "rgba(59, 130, 246, 0.6)",
          "rgba(168, 85, 247, 0.6)",
          "rgba(34, 197, 94, 0.6)",
          "rgba(251, 146, 60, 0.6)",
        ]

        charts.push(
          new Chart(ctx, {
            type: "radar",
            data: {
              labels: ["Payback", "NPV", "ROI", "IRR"],
              datasets: projects.map((p, i) => ({
                label: p.name,
                data: [
                  normalize(paybacks[i], Math.min(...paybacks), Math.max(...paybacks)),
                  normalize(npvs[i], Math.min(...npvs), Math.max(...npvs)),
                  normalize(rois[i], Math.min(...rois), Math.max(...rois)),
                  normalize(irrs[i], Math.min(...irrs), Math.max(...irrs)),
                ],
                backgroundColor: colors[i % colors.length],
                borderColor: colors[i % colors.length].replace("0.6", "1"),
                borderWidth: 2,
              })),
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                r: {
                  beginAtZero: true,
                  max: 100,
                },
              },
            },
          }),
        )
      }
    }

    return () => {
      charts.forEach((chart) => chart.destroy())
    }
  }, [projects, results, darkMode])

  return (
    <div className="min-h-screen p-6 relative">
      <button
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 z-10"
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun className="w-6 h-6 text-yellow-500" /> : <Moon className="w-6 h-6 text-gray-700" />}
      </button>

      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">Financial Analysis Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-300">Comprehensive metrics and visualizations</p>
          <div className="mt-4 bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Step 2 of 3:</strong> Review your analysis results
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {projects.map((project, index) => {
            const result = results[index]
            return (
              <Card key={index} className="p-6 bg-white dark:bg-gray-800 shadow-xl">
                <h3 className="font-semibold text-lg mb-4 text-gray-800 dark:text-white">{project.name}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Payback Period</p>
                    <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {typeof result.paybackPeriod === "number"
                        ? `${result.paybackPeriod.toFixed(2)} years`
                        : result.paybackPeriod}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">NPV</p>
                    <p
                      className={`text-xl font-bold ${result.npv >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
                    >
                      ${result.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">ROI</p>
                    <p className="text-xl font-bold text-purple-600 dark:text-purple-400">{result.roi.toFixed(2)}%</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">IRR</p>
                    <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
                      {typeof result.irr === "number" ? `${result.irr.toFixed(2)}%` : result.irr}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Payback Period Comparison</h3>
            <div className="h-64">
              <canvas ref={paybackChartRef}></canvas>
            </div>
          </Card>

          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">NPV Comparison</h3>
            <div className="h-64">
              <canvas ref={npvChartRef}></canvas>
            </div>
          </Card>

          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">ROI Comparison</h3>
            <div className="h-64">
              <canvas ref={roiChartRef}></canvas>
            </div>
          </Card>

          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Overall Comparison</h3>
            <div className="h-64">
              <canvas ref={comparisonChartRef}></canvas>
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Cash Flow Trends</h3>
          <div className="h-80">
            <canvas ref={cashFlowChartRef}></canvas>
          </div>
        </Card>

        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline" size="lg">
            Back
          </Button>
          <Button
            onClick={onNext}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            View Detailed Report
          </Button>
        </div>
      </div>
    </div>
  )
}
