import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

// Mock data structure following the specification
const mockData = {
  user: {
    userId: 'user_1',
    email: 'demo@stratagem.ai',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString()
  },
  projects: [
    {
      projectId: 'proj_1',
      userId: 'user_1',
      name: 'Product Launch Q1 2024',
      createdAt: new Date().toISOString()
    }
  ],
  frameworks: [
    {
      frameworkId: 'fw_1',
      projectId: 'proj_1',
      name: 'SWOT Analysis',
      definition: 'Strengths, Weaknesses, Opportunities, Threats analysis framework',
      isCustom: false
    },
    {
      frameworkId: 'fw_2',
      projectId: 'proj_1',
      name: 'RICE Scoring',
      definition: 'Reach, Impact, Confidence, Effort prioritization framework',
      isCustom: false
    }
  ],
  insights: [
    {
      insightId: 'ins_1',
      projectId: 'proj_1',
      dataSource: 'User Analytics',
      synthesizedText: 'User engagement has increased 23% over the past month, with mobile users showing highest retention rates.',
      timestamp: new Date().toISOString()
    },
    {
      insightId: 'ins_2',
      projectId: 'proj_1',
      dataSource: 'Market Analysis',
      synthesizedText: 'Competitive analysis shows a 15% market opportunity in the mid-market segment.',
      timestamp: new Date().toISOString()
    }
  ],
  simulators: [
    {
      simulatorId: 'sim_1',
      projectId: 'proj_1',
      name: 'Feature Launch Impact',
      scenarioDefinition: 'Modeling the impact of new feature launch on user acquisition',
      results: {
        scenario1: { userGrowth: '12%', revenue: '$45K' },
        scenario2: { userGrowth: '8%', revenue: '$32K' }
      }
    }
  ]
}

const dashboardMetrics = {
  userGrowth: 23.5,
  revenue: 125000,
  retention: 87.2,
  satisfaction: 4.6,
  trends: [
    { month: 'Jan', users: 1200, revenue: 32000 },
    { month: 'Feb', users: 1450, revenue: 38000 },
    { month: 'Mar', users: 1680, revenue: 42000 },
    { month: 'Apr', users: 1820, revenue: 45000 },
    { month: 'May', users: 2100, revenue: 52000 },
    { month: 'Jun', users: 2350, revenue: 58000 }
  ]
}

export const AppProvider = ({ children }) => {
  const [currentProject, setCurrentProject] = useState(mockData.projects[0])
  const [insights, setInsights] = useState(mockData.insights)
  const [frameworks, setFrameworks] = useState(mockData.frameworks)
  const [simulators, setSimulators] = useState(mockData.simulators)
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false)

  const generateAIInsight = async (prompt) => {
    setIsGeneratingInsight(true)
    try {
      // Simulate AI insight generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newInsight = {
        insightId: `ins_${Date.now()}`,
        projectId: currentProject.projectId,
        dataSource: 'AI Analysis',
        synthesizedText: `Based on the analysis: ${prompt}. The data suggests focusing on user engagement metrics and optimizing the conversion funnel for better results.`,
        timestamp: new Date().toISOString()
      }
      
      setInsights(prev => [newInsight, ...prev])
      return newInsight
    } finally {
      setIsGeneratingInsight(false)
    }
  }

  const createFramework = (name, definition) => {
    const newFramework = {
      frameworkId: `fw_${Date.now()}`,
      projectId: currentProject.projectId,
      name,
      definition,
      isCustom: true
    }
    setFrameworks(prev => [...prev, newFramework])
    return newFramework
  }

  const runSimulation = (name, scenario) => {
    const newSimulation = {
      simulatorId: `sim_${Date.now()}`,
      projectId: currentProject.projectId,
      name,
      scenarioDefinition: scenario,
      results: {
        scenario1: { 
          userGrowth: `${Math.floor(Math.random() * 20 + 5)}%`, 
          revenue: `$${Math.floor(Math.random() * 50 + 20)}K` 
        },
        scenario2: { 
          userGrowth: `${Math.floor(Math.random() * 15 + 3)}%`, 
          revenue: `$${Math.floor(Math.random() * 40 + 15)}K` 
        }
      }
    }
    setSimulators(prev => [...prev, newSimulation])
    return newSimulation
  }

  const value = {
    user: mockData.user,
    currentProject,
    setCurrentProject,
    insights,
    frameworks,
    simulators,
    dashboardMetrics,
    generateAIInsight,
    createFramework,
    runSimulation,
    isGeneratingInsight
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}