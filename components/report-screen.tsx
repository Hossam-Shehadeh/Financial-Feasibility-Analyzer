"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Moon, Sun, Download, RotateCcw } from "lucide-react"
import type { Project } from "@/types/project"
import { calculateMetrics } from "@/lib/calculations"

interface ReportScreenProps {
  projects: Project[]
  onBack: () => void
  onReset: () => void
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function ReportScreen({ projects, onBack, onReset, darkMode, toggleDarkMode }: ReportScreenProps) {
  const results = projects.map((p) => calculateMetrics(p))

  const exportReport = () => {
    const reportContent = generateReportHTML()
    const blob = new Blob([reportContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "financial_feasibility_report.html"
    a.click()
    URL.revokeObjectURL(url)
  }

  const generateReportHTML = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>Financial Feasibility Report</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }
    h1 { color: #2563eb; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background-color: #2563eb; color: white; }
    .positive { color: green; font-weight: bold; }
    .negative { color: red; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Financial Feasibility Analysis Report</h1>
  <p>Generated on: ${new Date().toLocaleDateString()}</p>
  
  ${projects
    .map((project, index) => {
      const result = results[index]
      return `
      <h2>${project.name}</h2>
      <table>
        <tr><th>Metric</th><th>Value</th></tr>
        <tr><td>Initial Investment</td><td>$${project.initialInvestment.toLocaleString()}</td></tr>
        <tr><td>Discount Rate</td><td>${project.discountRate}%</td></tr>
        <tr><td>Payback Period</td><td>${typeof result.paybackPeriod === "number" ? result.paybackPeriod.toFixed(2) + " years" : result.paybackPeriod}</td></tr>
        <tr><td>NPV</td><td class="${result.npv >= 0 ? "positive" : "negative"}">$${result.npv.toLocaleString()}</td></tr>
        <tr><td>ROI</td><td>${result.roi.toFixed(2)}%</td></tr>
        <tr><td>IRR</td><td>${typeof result.irr === "number" ? result.irr.toFixed(2) + "%" : result.irr}</td></tr>
      </table>
      
      <h3>Annual Cash Flows</h3>
      <table>
        <tr><th>Year</th><th>Cash Flow</th></tr>
        ${project.annualCashFlows.map((cf, i) => `<tr><td>Year ${i + 1}</td><td>$${cf.toLocaleString()}</td></tr>`).join("")}
      </table>
    `
    })
    .join("")}
  
  <h2>Recommendations</h2>
  ${projects
    .map((project, index) => {
      const result = results[index]
      let recommendation = ""

      if (result.npv > 0 && typeof result.irr === "number" && result.irr > project.discountRate) {
        recommendation =
          "✅ <strong>Recommended:</strong> This project shows positive NPV and IRR exceeds the discount rate."
      } else if (result.npv < 0) {
        recommendation = "❌ <strong>Not Recommended:</strong> This project has negative NPV."
      } else {
        recommendation = "⚠️ <strong>Caution:</strong> Review this project carefully before proceeding."
      }

      return `<p><strong>${project.name}:</strong> ${recommendation}</p>`
    })
    .join("")}
</body>
</html>
    `
  }

  return (
    <div className="min-h-screen p-6 relative">
      <button
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 z-10"
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun className="w-6 h-6 text-yellow-500" /> : <Moon className="w-6 h-6 text-gray-700" />}
      </button>

      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">Detailed Financial Report</h2>
          <p className="text-gray-600 dark:text-gray-300">Comprehensive analysis and recommendations</p>
          <div className="mt-4 bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 p-4 rounded">
            <p className="text-sm text-green-800 dark:text-green-200">
              <strong>Step 3 of 3:</strong> Review recommendations and export your report
            </p>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          {projects.map((project, index) => {
            const result = results[index]
            const isRecommended = result.npv > 0 && typeof result.irr === "number" && result.irr > project.discountRate

            return (
              <Card key={index} className="p-6 bg-white dark:bg-gray-800 shadow-xl">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{project.name}</h3>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      isRecommended
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {isRecommended ? "✅ Recommended" : "❌ Not Recommended"}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">Investment Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Initial Investment:</span>
                        <span className="font-semibold text-gray-800 dark:text-white">
                          ${project.initialInvestment.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Discount Rate:</span>
                        <span className="font-semibold text-gray-800 dark:text-white">{project.discountRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Project Duration:</span>
                        <span className="font-semibold text-gray-800 dark:text-white">
                          {project.annualCashFlows.length} years
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Total Cash Inflows:</span>
                        <span className="font-semibold text-gray-800 dark:text-white">
                          ${project.annualCashFlows.reduce((a, b) => a + b, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">Financial Metrics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Payback Period:</span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {typeof result.paybackPeriod === "number"
                            ? `${result.paybackPeriod.toFixed(2)} years`
                            : result.paybackPeriod}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Net Present Value:</span>
                        <span
                          className={`font-semibold ${
                            result.npv >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          ${result.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Return on Investment:</span>
                        <span className="font-semibold text-purple-600 dark:text-purple-400">
                          {result.roi.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Internal Rate of Return:</span>
                        <span className="font-semibold text-orange-600 dark:text-orange-400">
                          {typeof result.irr === "number" ? `${result.irr.toFixed(2)}%` : result.irr}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h4 className="font-semibold mb-3 text-gray-700 dark:text-gray-300">Analysis & Recommendation</h4>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    {result.npv > 0 && typeof result.irr === "number" && result.irr > project.discountRate ? (
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        This project is{" "}
                        <strong className="text-green-600 dark:text-green-400">financially viable</strong>. The positive
                        NPV of ${result.npv.toLocaleString()} indicates the project will add value. The IRR of{" "}
                        {result.irr.toFixed(2)}% exceeds the discount rate of {project.discountRate}%, suggesting
                        returns above the required rate.
                        {typeof result.paybackPeriod === "number" &&
                          ` The investment will be recovered in approximately ${result.paybackPeriod.toFixed(2)} years.`}
                      </p>
                    ) : result.npv < 0 ? (
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        This project is <strong className="text-red-600 dark:text-red-400">not recommended</strong>. The
                        negative NPV of ${result.npv.toLocaleString()} indicates the project will destroy value.
                        Consider revising the project parameters or exploring alternative investments.
                      </p>
                    ) : (
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        This project requires{" "}
                        <strong className="text-yellow-600 dark:text-yellow-400">careful consideration</strong>. While
                        the NPV is positive, other factors should be reviewed before proceeding. Consider conducting
                        sensitivity analysis and reviewing assumptions.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300 text-sm">Annual Cash Flows</h4>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {project.annualCashFlows.map((cf, i) => (
                      <div key={i} className="flex-shrink-0 bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded text-xs">
                        <div className="text-gray-600 dark:text-gray-400">Year {i + 1}</div>
                        <div className="font-semibold text-gray-800 dark:text-white">${cf.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-4 justify-between">
          <Button onClick={onBack} variant="outline" size="lg">
            Back to Analysis
          </Button>
          <div className="flex gap-4">
            <Button onClick={exportReport} size="lg" variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button onClick={onReset} size="lg" variant="destructive">
              <RotateCcw className="w-4 h-4 mr-2" />
              Start New Analysis
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
