"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Moon, Sun, Plus, Trash2, Upload, Download, FileSpreadsheet } from "lucide-react"
import type { Project } from "@/types/project"
import * as XLSX from "xlsx"

interface DataInputScreenProps {
  projects: Project[]
  setProjects: (projects: Project[]) => void
  onNext: () => void
  onBack: () => void
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function DataInputScreen({
  projects,
  setProjects,
  onNext,
  onBack,
  darkMode,
  toggleDarkMode,
}: DataInputScreenProps) {
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({
    name: "",
    initialInvestment: 0,
    annualCashFlows: [0, 0, 0, 0, 0],
    discountRate: 10,
  })

  const addProject = () => {
    if (!currentProject.name || !currentProject.initialInvestment) {
      alert("Please fill in project name and initial investment")
      return
    }

    setProjects([...projects, currentProject as Project])
    setCurrentProject({
      name: "",
      initialInvestment: 0,
      annualCashFlows: [0, 0, 0, 0, 0],
      discountRate: 10,
    })
  }

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index))
  }

  const updateCashFlow = (index: number, value: number) => {
    const newCashFlows = [...(currentProject.annualCashFlows || [])]
    newCashFlows[index] = value
    setCurrentProject({ ...currentProject, annualCashFlows: newCashFlows })
  }

  const addYear = () => {
    setCurrentProject({
      ...currentProject,
      annualCashFlows: [...(currentProject.annualCashFlows || []), 0],
    })
  }

  const removeYear = () => {
    if ((currentProject.annualCashFlows?.length || 0) > 1) {
      setCurrentProject({
        ...currentProject,
        annualCashFlows: currentProject.annualCashFlows?.slice(0, -1),
      })
    }
  }

  const loadSampleData = () => {
    const sampleProjects: Project[] = [
      {
        name: "Project Alpha",
        initialInvestment: 100000,
        annualCashFlows: [30000, 35000, 40000, 45000, 50000],
        discountRate: 10,
      },
      {
        name: "Project Beta",
        initialInvestment: 150000,
        annualCashFlows: [40000, 45000, 50000, 55000, 60000],
        discountRate: 12,
      },
    ]
    setProjects(sampleProjects)
  }

  const exportToExcel = () => {
    const data = projects.map((p) => ({
      "Project Name": p.name,
      "Initial Investment": p.initialInvestment,
      "Discount Rate (%)": p.discountRate,
      ...p.annualCashFlows.reduce((acc, cf, i) => ({ ...acc, [`Year ${i + 1}`]: cf }), {}),
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Projects")
    XLSX.writeFile(wb, "financial_feasibility_data.xlsx")
  }

  const importFromExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const data = new Uint8Array(event.target?.result as ArrayBuffer)
      const workbook = XLSX.read(data, { type: "array" })
      const worksheet = workbook.Sheets[workbook.SheetNames[0]]
      const jsonData = XLSX.utils.sheet_to_json(worksheet)

      const importedProjects: Project[] = jsonData.map((row: any) => {
        const cashFlows: number[] = []
        let i = 1
        while (row[`Year ${i}`] !== undefined) {
          cashFlows.push(Number(row[`Year ${i}`]) || 0)
          i++
        }

        return {
          name: row["Project Name"] || "Unnamed Project",
          initialInvestment: Number(row["Initial Investment"]) || 0,
          discountRate: Number(row["Discount Rate (%)"]) || 10,
          annualCashFlows: cashFlows.length > 0 ? cashFlows : [0, 0, 0, 0, 0],
        }
      })

      setProjects(importedProjects)
    }
    reader.readAsArrayBuffer(file)
  }

  const canProceed = projects.length > 0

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
          <h2 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">Project Data Input</h2>
          <p className="text-gray-600 dark:text-gray-300">Enter your investment project details</p>
          <div className="mt-4 bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Step 1 of 3:</strong> Add at least one project to continue
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Add New Project</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Project Name</label>
                <Input
                  type="text"
                  value={currentProject.name}
                  onChange={(e) => setCurrentProject({ ...currentProject, name: e.target.value })}
                  placeholder="e.g., Project Alpha"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Initial Investment ($)
                </label>
                <Input
                  type="number"
                  value={currentProject.initialInvestment}
                  onChange={(e) => setCurrentProject({ ...currentProject, initialInvestment: Number(e.target.value) })}
                  placeholder="100000"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Discount Rate (%)
                </label>
                <Input
                  type="number"
                  value={currentProject.discountRate}
                  onChange={(e) => setCurrentProject({ ...currentProject, discountRate: Number(e.target.value) })}
                  placeholder="10"
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Annual Cash Flows ($)
                  </label>
                  <div className="flex gap-2">
                    <Button onClick={addYear} size="sm" variant="outline">
                      <Plus className="w-4 h-4" />
                    </Button>
                    <Button onClick={removeYear} size="sm" variant="outline">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {currentProject.annualCashFlows?.map((cf, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400 w-16">Year {i + 1}:</span>
                      <Input
                        type="number"
                        value={cf}
                        onChange={(e) => updateCashFlow(i, Number(e.target.value))}
                        className="flex-1"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Button onClick={addProject} className="w-full bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Quick Actions</h3>
              <div className="space-y-3">
                <Button onClick={loadSampleData} variant="outline" className="w-full justify-start bg-transparent">
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  Load Sample Data
                </Button>
                <label className="block">
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={importFromExcel}
                    className="hidden"
                    id="excel-import"
                  />
                  <Button asChild variant="outline" className="w-full justify-start cursor-pointer bg-transparent">
                    <label htmlFor="excel-import" className="cursor-pointer">
                      <Upload className="w-4 h-4 mr-2" />
                      Import from Excel
                    </label>
                  </Button>
                </label>
                <Button
                  onClick={exportToExcel}
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  disabled={projects.length === 0}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export to Excel
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 shadow-xl">
              <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Projects Added</h3>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{projects.length}</p>
            </Card>
          </div>
        </div>

        {projects.length > 0 && (
          <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl mb-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Current Projects</h3>
            <div className="space-y-3">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 dark:text-white">{project.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Investment: ${project.initialInvestment.toLocaleString()} | Rate: {project.discountRate}% | Years:{" "}
                      {project.annualCashFlows.length}
                    </p>
                  </div>
                  <Button onClick={() => removeProject(index)} variant="destructive" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="flex justify-between">
          <Button onClick={onBack} variant="outline" size="lg">
            Back
          </Button>
          <Button
            onClick={onNext}
            disabled={!canProceed}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Continue to Analysis
          </Button>
        </div>
      </div>
    </div>
  )
}
