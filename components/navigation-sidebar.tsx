"use client"

import type React from "react"

import { Moon, Sun, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavigationItem {
  id: number
  name: string
  icon: React.ComponentType<{ className?: string }>
}

interface NavigationSidebarProps {
  items: NavigationItem[]
  currentScreen: number
  setCurrentScreen: (screen: number) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  darkMode: boolean
  toggleDarkMode: () => void
}

export default function NavigationSidebar({
  items,
  currentScreen,
  setCurrentScreen,
  isOpen,
  setIsOpen,
  darkMode,
  toggleDarkMode,
}: NavigationSidebarProps) {
  return (
    <>
      {/* Toggle button for mobile */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden"
        size="icon"
        variant="outline"
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 z-40 ${
          isOpen ? "w-64" : "w-0 -translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 mt-2">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              FinAnalyzer
            </h2>
            <Button onClick={toggleDarkMode} size="icon" variant="ghost">
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>

          {/* Navigation items */}
          <nav className="flex-1 space-y-2">
            {items.map((item) => {
              const Icon = item.icon
              const isActive = currentScreen === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">Financial Feasibility Analyzer v2.0</p>
          </div>
        </div>
      </aside>
    </>
  )
}
