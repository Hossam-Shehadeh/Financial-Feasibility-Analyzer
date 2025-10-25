"use client"

import { Card } from "@/components/ui/card"
import type { Project, TimelineEvent } from "@/types/project"
import { Calendar, TrendingUp, DollarSign } from "lucide-react"

interface TimelineScreenProps {
  projects: Project[]
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function TimelineScreen({ projects }: TimelineScreenProps) {
  if (projects.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <Card className="p-12 text-center max-w-md">
          <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">No Projects to Display</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add projects in the Data Input screen to see timeline views.
          </p>
        </Card>
      </div>
    )
  }

  const generateTimeline = (project: Project): TimelineEvent[] => {
    let cumulative = -project.initialInvestment
    const events: TimelineEvent[] = [
      {
        year: 0,
        cashFlow: -project.initialInvestment,
        cumulativeCashFlow: cumulative,
        milestone: "Initial Investment",
      },
    ]

    project.annualCashFlows.forEach((cashFlow, index) => {
      cumulative += cashFlow
      events.push({
        year: index + 1,
        cashFlow,
        cumulativeCashFlow: cumulative,
        milestone: cumulative >= 0 && events[index].cumulativeCashFlow < 0 ? "Break-Even Point" : undefined,
      })
    })

    return events
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
            Project Timeline
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Visualize cash flows and milestones over time</p>
        </div>

        {/* Timeline for each project */}
        <div className="space-y-12">
          {projects.map((project, projectIndex) => {
            const timeline = generateTimeline(project)
            const maxAbsValue = Math.max(...timeline.map((e) => Math.abs(e.cumulativeCashFlow)))

            return (
              <Card key={projectIndex} className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">{project.name}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Initial Investment: ${project.initialInvestment.toLocaleString()} | Discount Rate:{" "}
                    {project.discountRate}%
                  </p>
                </div>

                {/* Timeline visualization */}
                <div className="relative">
                  {/* Horizontal line */}
                  <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-300 dark:bg-gray-600" />

                  {/* Timeline events */}
                  <div className="flex justify-between items-center relative pb-8">
                    {timeline.map((event, index) => {
                      const isPositive = event.cumulativeCashFlow >= 0
                      const barHeight = (Math.abs(event.cumulativeCashFlow) / maxAbsValue) * 150

                      return (
                        <div key={index} className="flex flex-col items-center flex-1 relative group">
                          {/* Bar */}
                          <div
                            className={`w-12 rounded-t-lg transition-all duration-300 group-hover:scale-110 ${
                              isPositive ? "bg-green-500" : "bg-red-500"
                            }`}
                            style={{
                              height: `${barHeight}px`,
                              marginBottom: isPositive ? "0" : `-${barHeight}px`,
                            }}
                          />

                          {/* Node */}
                          <div
                            className={`w-6 h-6 rounded-full border-4 border-white dark:border-gray-800 z-10 ${
                              event.milestone
                                ? "bg-yellow-500 animate-pulse"
                                : isPositive
                                  ? "bg-green-500"
                                  : "bg-red-500"
                            }`}
                          />

                          {/* Year label */}
                          <div className="mt-2 text-sm font-semibold">Year {event.year}</div>

                          {/* Cash flow */}
                          <div
                            className={`text-xs font-medium ${event.cashFlow >= 0 ? "text-green-600" : "text-red-600"}`}
                          >
                            ${event.cashFlow.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </div>

                          {/* Cumulative */}
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            Σ ${event.cumulativeCashFlow.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </div>

                          {/* Milestone badge */}
                          {event.milestone && (
                            <div className="absolute -top-8 px-3 py-1 bg-yellow-500 text-white text-xs font-bold rounded-full whitespace-nowrap shadow-lg">
                              {event.milestone}
                            </div>
                          )}

                          {/* Hover tooltip */}
                          <div className="absolute top-full mt-4 px-4 py-3 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap">
                            <div className="font-bold mb-1">Year {event.year}</div>
                            <div>Cash Flow: ${event.cashFlow.toLocaleString()}</div>
                            <div>Cumulative: ${event.cumulativeCashFlow.toLocaleString()}</div>
                            {event.milestone && <div className="text-yellow-400 mt-1">🎯 {event.milestone}</div>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Summary stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-center">
                    <DollarSign className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Cash Inflow</p>
                    <p className="text-lg font-bold">
                      ${project.annualCashFlows.reduce((sum, cf) => sum + cf, 0).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center">
                    <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-500" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Final Position</p>
                    <p
                      className={`text-lg font-bold ${timeline[timeline.length - 1].cumulativeCashFlow >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      $
                      {timeline[timeline.length - 1].cumulativeCashFlow.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Project Duration</p>
                    <p className="text-lg font-bold">{project.annualCashFlows.length} years</p>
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
