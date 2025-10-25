"use client"

import { useState, useEffect } from "react"
import WelcomeScreen from "@/components/welcome-screen"
import DataInputScreen from "@/components/data-input-screen"
import AnalysisScreen from "@/components/analysis-screen"
import ReportScreen from "@/components/report-screen"
import ScenarioComparisonScreen from "@/components/scenario-comparison-screen"
import RiskAssessmentScreen from "@/components/risk-assessment-screen"
import TimelineScreen from "@/components/timeline-screen"
import AiInsightsScreen from "@/components/ai-insights-screen"
import PortfolioDashboard from "@/components/portfolio-dashboard"
import NavigationSidebar from "@/components/navigation-sidebar"
import type { Project } from "@/types/project"
import {
  LayoutDashboard,
  TrendingUp,
  GitCompare,
  AlertTriangle,
  Calendar,
  Sparkles,
  FileText,
  Database,
} from "lucide-react"

export default function FinancialFeasibilityApp() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [projects, setProjects] = useState<Project[]>([])
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const savedProjects = localStorage.getItem("feasibilityProjects")
    const savedDarkMode = localStorage.getItem("darkMode")

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }

    if (savedDarkMode === "true") {
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem("feasibilityProjects", JSON.stringify(projects))
    }
  }, [projects])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
    localStorage.setItem("darkMode", (!darkMode).toString())
  }

  const navigationItems = [
    { id: 0, name: "Welcome", icon: LayoutDashboard },
    { id: 1, name: "Data Input", icon: Database },
    { id: 2, name: "Analysis", icon: TrendingUp },
    { id: 3, name: "Report", icon: FileText },
    { id: 4, name: "Portfolio", icon: LayoutDashboard },
    { id: 5, name: "Scenarios", icon: GitCompare },
    { id: 6, name: "Risk Assessment", icon: AlertTriangle },
    { id: 7, name: "Timeline", icon: Calendar },
    { id: 8, name: "AI Insights", icon: Sparkles },
  ]

  const handleNext = () => {
    setCurrentScreen((prev) => Math.min(prev + 1, 8))
  }

  const handleBack = () => {
    setCurrentScreen((prev) => Math.max(prev - 1, 0))
  }

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data? This cannot be undone.")) {
      setProjects([])
      setCurrentScreen(0)
      localStorage.removeItem("feasibilityProjects")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 flex">
      {currentScreen > 0 && (
        <NavigationSidebar
          items={navigationItems}
          currentScreen={currentScreen}
          setCurrentScreen={setCurrentScreen}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
      )}

      <div className={`flex-1 transition-all duration-300 ${currentScreen > 0 && sidebarOpen ? "ml-64" : "ml-0"}`}>
        {currentScreen === 0 && (
          <WelcomeScreen onNext={handleNext} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}

        {currentScreen === 1 && (
          <DataInputScreen
            projects={projects}
            setProjects={setProjects}
            onNext={handleNext}
            onBack={handleBack}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}

        {currentScreen === 2 && (
          <AnalysisScreen
            projects={projects}
            onNext={handleNext}
            onBack={handleBack}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}

        {currentScreen === 3 && (
          <ReportScreen
            projects={projects}
            onBack={handleBack}
            onReset={handleReset}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}

        {currentScreen === 4 && (
          <PortfolioDashboard projects={projects} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}

        {currentScreen === 5 && (
          <ScenarioComparisonScreen projects={projects} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}

        {currentScreen === 6 && (
          <RiskAssessmentScreen projects={projects} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}

        {currentScreen === 7 && (
          <TimelineScreen projects={projects} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}

        {currentScreen === 8 && (
          <AiInsightsScreen projects={projects} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        )}
      </div>
    </div>
  )
}
