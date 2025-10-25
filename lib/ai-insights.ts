import type { Project, CalculationResults, AiInsight } from "@/types/project"

interface ProjectWithResults {
  project: Project
  results: CalculationResults
}

export function generateAiInsights(projectsWithResults: ProjectWithResults[]): AiInsight[] {
  const insights: AiInsight[] = []

  // Portfolio-level insights
  const totalNPV = projectsWithResults.reduce((sum, p) => sum + p.results.npv, 0)
  const profitableCount = projectsWithResults.filter((p) => p.results.npv > 0).length
  const totalInvestment = projectsWithResults.reduce((sum, p) => sum + p.project.initialInvestment, 0)

  // Insight 1: Portfolio performance
  if (profitableCount / projectsWithResults.length >= 0.7) {
    insights.push({
      type: "insight",
      title: "Strong Portfolio Performance",
      description: `${profitableCount} out of ${projectsWithResults.length} projects show positive NPV. Your portfolio is well-positioned for growth.`,
      impact: "high",
      confidence: 0.9,
    })
  } else if (profitableCount / projectsWithResults.length < 0.5) {
    insights.push({
      type: "warning",
      title: "Portfolio Underperformance",
      description: `Only ${profitableCount} out of ${projectsWithResults.length} projects are profitable. Consider reviewing your investment strategy.`,
      impact: "high",
      confidence: 0.85,
    })
  }

  // Insight 2: Best performing project
  const bestProject = projectsWithResults.reduce((best, current) =>
    current.results.npv > best.results.npv ? current : best,
  )
  if (bestProject.results.npv > 0) {
    insights.push({
      type: "opportunity",
      title: "Top Performer Identified",
      description: `"${bestProject.project.name}" shows exceptional returns with NPV of $${bestProject.results.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}. Consider allocating more resources to similar projects.`,
      impact: "high",
      confidence: 0.95,
    })
  }

  // Insight 3: Worst performing project
  const worstProject = projectsWithResults.reduce((worst, current) =>
    current.results.npv < worst.results.npv ? current : worst,
  )
  if (worstProject.results.npv < 0) {
    insights.push({
      type: "warning",
      title: "Underperforming Investment",
      description: `"${worstProject.project.name}" shows negative NPV of $${worstProject.results.npv.toLocaleString(undefined, { maximumFractionDigits: 0 })}. Consider exit strategies or restructuring.`,
      impact: "high",
      confidence: 0.88,
    })
  }

  // Insight 4: ROI analysis
  const avgROI =
    projectsWithResults.reduce((sum, p) => {
      const roi = typeof p.results.roi === "number" ? p.results.roi : 0
      return sum + roi
    }, 0) / projectsWithResults.length

  if (avgROI > 50) {
    insights.push({
      type: "insight",
      title: "Excellent Return on Investment",
      description: `Your portfolio shows an average ROI of ${avgROI.toFixed(1)}%, significantly above market benchmarks.`,
      impact: "medium",
      confidence: 0.82,
    })
  } else if (avgROI < 10) {
    insights.push({
      type: "recommendation",
      title: "ROI Below Expectations",
      description: `Average ROI of ${avgROI.toFixed(1)}% is below typical market returns. Consider diversifying into higher-yield opportunities.`,
      impact: "medium",
      confidence: 0.75,
    })
  }

  // Insight 5: Payback period analysis
  const quickPaybackProjects = projectsWithResults.filter(
    (p) => typeof p.results.paybackPeriod === "number" && p.results.paybackPeriod < 3,
  )
  if (quickPaybackProjects.length > 0) {
    insights.push({
      type: "opportunity",
      title: "Fast Capital Recovery",
      description: `${quickPaybackProjects.length} project(s) offer payback periods under 3 years, providing quick liquidity and reduced risk exposure.`,
      impact: "medium",
      confidence: 0.9,
    })
  }

  // Insight 6: Diversification recommendation
  if (projectsWithResults.length < 3) {
    insights.push({
      type: "recommendation",
      title: "Consider Portfolio Diversification",
      description:
        "With only a few projects, your portfolio may be exposed to concentration risk. Consider adding more diverse investments.",
      impact: "medium",
      confidence: 0.7,
    })
  }

  // Insight 7: IRR analysis
  const highIRRProjects = projectsWithResults.filter((p) => typeof p.results.irr === "number" && p.results.irr > 20)
  if (highIRRProjects.length > 0) {
    insights.push({
      type: "insight",
      title: "High Internal Rate of Return",
      description: `${highIRRProjects.length} project(s) show IRR above 20%, indicating strong value creation potential.`,
      impact: "high",
      confidence: 0.87,
    })
  }

  // Insight 8: Cash flow consistency
  const consistentProjects = projectsWithResults.filter((p) => {
    const cashFlows = p.project.annualCashFlows
    const mean = cashFlows.reduce((sum, cf) => sum + cf, 0) / cashFlows.length
    const variance = cashFlows.reduce((sum, cf) => sum + Math.pow(cf - mean, 2), 0) / cashFlows.length
    const coefficientOfVariation = Math.sqrt(variance) / mean
    return coefficientOfVariation < 0.3
  })

  if (consistentProjects.length > projectsWithResults.length / 2) {
    insights.push({
      type: "insight",
      title: "Stable Cash Flow Profile",
      description:
        "Most projects show consistent cash flows, reducing volatility and improving predictability of returns.",
      impact: "medium",
      confidence: 0.8,
    })
  }

  return insights
}
