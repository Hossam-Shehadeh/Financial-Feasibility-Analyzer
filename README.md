<div align="center">

# 💰 Financial Feasibility Analyzer

### *Transform Investment Decisions with AI-Powered Analytics*

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.0-ff6384?style=for-the-badge&logo=chart.js)](https://www.chartjs.org/)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [Tech Stack](#-tech-stack)

</div>

---

## 🎯 Overview

**Financial Feasibility Analyzer** is a cutting-edge web application that revolutionizes investment analysis. Built with Next.js 16 and powered by advanced financial algorithms, it provides comprehensive tools for evaluating project viability, comparing scenarios, assessing risks, and generating AI-powered insights.

Whether you're a financial analyst, investor, or business owner, this platform delivers professional-grade analysis with an intuitive, visually stunning interface.

---

## ✨ Features

### 📊 **Core Analysis Tools**

- **Multi-Project Management** - Analyze unlimited investment projects simultaneously
- **Advanced Financial Metrics** - Payback Period, NPV, ROI, IRR calculations
- **Real-Time Calculations** - Instant updates as you modify project parameters
- **Excel Integration** - Import/export data seamlessly with XLSX support

### 🎨 **Creative Visualizations**

- **Interactive Charts** - 5+ chart types including line, bar, pie, radar, and doughnut
- **Portfolio Dashboard** - Bird's-eye view with health scores and visual metrics
- **Risk Heat Maps** - Color-coded risk assessment matrices
- **Timeline Visualizations** - Animated cash flow timelines with milestone tracking

### 🚀 **Advanced Features**

- **Scenario Comparison** - Side-by-side analysis of multiple investment scenarios
- **Risk Assessment** - Comprehensive risk metrics with sensitivity analysis
- **AI-Powered Insights** - Smart recommendations based on your data
- **What-If Analysis** - Test different parameters and see instant results
- **Presentation Mode** - Full-screen views optimized for stakeholder presentations

### 🎭 **User Experience**

- **Dark Mode** - Beautiful dark theme with smooth transitions
- **Auto-Save** - Never lose your work with automatic localStorage persistence
- **Responsive Design** - Flawless experience on desktop, tablet, and mobile
- **Keyboard Shortcuts** - Power-user features for faster navigation
- **Progress Tracking** - Visual indicators showing completion status

### 📈 **Data Management**

- **Sample Templates** - Pre-loaded examples to get started quickly
- **Bulk Import** - Upload multiple projects from Excel files
- **Export Options** - Download reports in Excel format
- **Data Validation** - Smart validation with helpful error messages

---

## 🎬 Demo

### Portfolio Dashboard
View all your projects at a glance with health scores, risk indicators, and key metrics.

### Scenario Comparison
Compare multiple investment scenarios side-by-side with editable parameters and real-time updates.

### Risk Assessment
Interactive risk matrix showing the relationship between risk levels and expected returns.

### AI Insights
Get intelligent recommendations and actionable insights based on your project data.

---

## 🚀 Installation

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, or pnpm package manager

### Quick Start

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/financial-feasibility-app.git
   cd financial-feasibility-app
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

---

## 📖 Usage

### Getting Started

1. **Welcome Screen** - Start by clicking "Get Started" or load sample data
2. **Data Input** - Add your projects with investment costs and cash flows
3. **Analysis** - View comprehensive financial metrics and visualizations
4. **Advanced Features** - Explore scenario comparison, risk assessment, and AI insights

### Navigation

- **Sidebar Menu** - Access all features from the left navigation panel
- **Screen Indicators** - Track your progress with the step indicator
- **Quick Actions** - Use buttons in the top-right for common tasks

### Keyboard Shortcuts

- `Ctrl/Cmd + S` - Save current project
- `Ctrl/Cmd + E` - Export to Excel
- `Ctrl/Cmd + D` - Toggle dark mode
- `Esc` - Close modals/dialogs

### Excel Import Format

Your Excel file should have the following structure:

| Project Name | Initial Investment | Year 1 | Year 2 | Year 3 | ... |
|--------------|-------------------|--------|--------|--------|-----|
| Project A    | 100000           | 30000  | 40000  | 50000  | ... |
| Project B    | 150000           | 45000  | 55000  | 65000  | ... |

---

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 16** - React framework with App Router
- **React 19.2** - Latest React with concurrent features
- **TypeScript** - Type-safe development

### Styling
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Geist Font** - Modern, clean typography

### Data Visualization
- **Chart.js 4.0** - Powerful charting library
- **react-chartjs-2** - React wrapper for Chart.js

### Data Processing
- **xlsx** - Excel file import/export
- **date-fns** - Date manipulation utilities

### State Management
- **React Hooks** - useState, useEffect, useCallback
- **localStorage** - Client-side data persistence

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Vercel Analytics** - Performance monitoring

---

## 📁 Project Structure

\`\`\`
financial-feasibility-app/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main application with screen routing
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── welcome-screen.tsx           # Landing page
│   ├── data-input-screen.tsx        # Project data entry
│   ├── analysis-screen.tsx          # Financial metrics & charts
│   ├── report-screen.tsx            # Detailed reports
│   ├── portfolio-dashboard.tsx      # Portfolio overview
│   ├── scenario-comparison-screen.tsx  # Scenario analysis
│   ├── risk-assessment-screen.tsx   # Risk metrics
│   ├── timeline-screen.tsx          # Timeline visualization
│   ├── ai-insights-screen.tsx       # AI recommendations
│   └── navigation-sidebar.tsx       # App navigation
├── lib/
│   ├── calculations.ts      # Financial calculation functions
│   ├── risk-calculations.ts # Risk assessment algorithms
│   └── ai-insights.ts       # AI insight generation
├── types/
│   └── project.ts          # TypeScript type definitions
└── public/
    └── images/             # Static assets
\`\`\`

---

## 🧮 Financial Calculations

### Payback Period
Time required to recover the initial investment.

\`\`\`typescript
Payback Period = Initial Investment / Average Annual Cash Flow
\`\`\`

### Net Present Value (NPV)
Present value of future cash flows minus initial investment.

\`\`\`typescript
NPV = Σ [Cash Flow / (1 + Discount Rate)^Year] - Initial Investment
\`\`\`

### Return on Investment (ROI)
Percentage return on the initial investment.

\`\`\`typescript
ROI = [(Total Cash Flows - Initial Investment) / Initial Investment] × 100
\`\`\`

### Internal Rate of Return (IRR)
Discount rate that makes NPV equal to zero (calculated using Newton-Raphson method).

---

## 🎨 Design System

### Color Palette

- **Primary**: Blue gradient (#3b82f6 → #2563eb)
- **Secondary**: Purple accent (#8b5cf6)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Neutral**: Gray scale (#f9fafb → #111827)

### Typography

- **Headings**: Geist Sans (600-700 weight)
- **Body**: Geist Sans (400-500 weight)
- **Code**: Geist Mono (400 weight)

---

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling (no inline styles)
- Write meaningful commit messages
- Add comments for complex logic
- Test on multiple screen sizes


---

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **Vercel** - For hosting and deployment platform
- **shadcn** - For beautiful UI components
- **Chart.js** - For powerful data visualizations

---

