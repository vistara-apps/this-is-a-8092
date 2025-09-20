import React, { useState } from 'react'
import { Zap, Play, Plus, BarChart3, TrendingUp, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ChartPlot from '../components/ChartPlot'

export default function Simulators() {
  const { simulators, frameworks, runSimulation } = useApp()
  const [showNewSimulatorForm, setShowNewSimulatorForm] = useState(false)
  const [newSimulator, setNewSimulator] = useState({
    name: '',
    scenario: '',
    framework: '',
    parameters: []
  })
  const [selectedSimulator, setSelectedSimulator] = useState(null)

  const handleCreateSimulator = (e) => {
    e.preventDefault()
    if (!newSimulator.name || !newSimulator.scenario) return

    const result = runSimulation(newSimulator.name, newSimulator.scenario)
    setShowNewSimulatorForm(false)
    setNewSimulator({ name: '', scenario: '', framework: '', parameters: [] })
    setSelectedSimulator(result)
  }

  const getSimulationChartData = (simulation) => {
    if (!simulation?.results) return []
    
    return [
      {
        scenario: 'Optimistic',
        growth: parseInt(simulation.results.scenario1?.userGrowth?.replace('%', '') || '0'),
        revenue: parseInt(simulation.results.scenario1?.revenue?.replace(/[$K]/g, '') || '0')
      },
      {
        scenario: 'Conservative',
        growth: parseInt(simulation.results.scenario2?.userGrowth?.replace('%', '') || '0'),
        revenue: parseInt(simulation.results.scenario2?.revenue?.replace(/[$K]/g, '') || '0')
      }
    ]
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Strategy Simulators</h1>
          <p className="text-dark-textSecondary mt-1">
            Model scenarios and predict outcomes before implementation
          </p>
        </div>
        <button
          onClick={() => setShowNewSimulatorForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
        >
          <Plus className="h-4 w-4" />
          New Simulation
        </button>
      </div>

      {/* New Simulator Form */}
      {showNewSimulatorForm && (
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-6">Create New Simulation</h3>
          
          <form onSubmit={handleCreateSimulator} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Simulation Name
              </label>
              <input
                type="text"
                value={newSimulator.name}
                onChange={(e) => setNewSimulator(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., New Feature Launch Impact"
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Framework (Optional)
              </label>
              <select
                value={newSimulator.framework}
                onChange={(e) => setNewSimulator(prev => ({ ...prev, framework: e.target.value }))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select a framework...</option>
                {frameworks.map((framework) => (
                  <option key={framework.frameworkId} value={framework.frameworkId}>
                    {framework.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                Scenario Definition
              </label>
              <textarea
                value={newSimulator.scenario}
                onChange={(e) => setNewSimulator(prev => ({ ...prev, scenario: e.target.value }))}
                placeholder="Describe the scenario you want to simulate (e.g., launching a new feature with different marketing strategies)..."
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={!newSimulator.name || !newSimulator.scenario}
                className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-white rounded-lg font-medium transition-colors duration-base"
              >
                <Play className="h-4 w-4" />
                Run Simulation
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNewSimulatorForm(false)
                  setNewSimulator({ name: '', scenario: '', framework: '', parameters: [] })
                }}
                className="px-4 py-2 text-dark-textSecondary hover:text-dark-textPrimary transition-colors duration-base"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Selected Simulation Results */}
      {selectedSimulator && (
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-dark-textPrimary">{selectedSimulator.name}</h3>
              <p className="text-sm text-dark-textSecondary">Simulation Results</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-md font-medium text-dark-textPrimary mb-4">Scenario Outcomes</h4>
              <div className="space-y-4">
                <div className="border border-dark-border rounded-lg p-4">
                  <h5 className="font-medium text-dark-textPrimary mb-2">Optimistic Scenario</h5>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-dark-textSecondary">User Growth</p>
                      <p className="text-xl font-bold text-accent">{selectedSimulator.results.scenario1?.userGrowth}</p>
                    </div>
                    <div>
                      <p className="text-sm text-dark-textSecondary">Revenue</p>
                      <p className="text-xl font-bold text-primary">{selectedSimulator.results.scenario1?.revenue}</p>
                    </div>
                  </div>
                </div>
                <div className="border border-dark-border rounded-lg p-4">
                  <h5 className="font-medium text-dark-textPrimary mb-2">Conservative Scenario</h5>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-dark-textSecondary">User Growth</p>
                      <p className="text-xl font-bold text-accent">{selectedSimulator.results.scenario2?.userGrowth}</p>
                    </div>
                    <div>
                      <p className="text-sm text-dark-textSecondary">Revenue</p>
                      <p className="text-xl font-bold text-primary">{selectedSimulator.results.scenario2?.revenue}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-md font-medium text-dark-textPrimary mb-4">Comparison Chart</h4>
              <ChartPlot
                variant="bar"
                data={getSimulationChartData(selectedSimulator)}
                config={{
                  xKey: 'scenario',
                  bars: [
                    { key: 'growth', name: 'Growth %' },
                    { key: 'revenue', name: 'Revenue (K)' }
                  ]
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Simulators Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {simulators.map((simulator) => (
          <div 
            key={simulator.simulatorId} 
            className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-accent/30 transition-colors duration-base cursor-pointer"
            onClick={() => setSelectedSimulator(simulator)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-textPrimary">{simulator.name}</h3>
                  <p className="text-sm text-dark-textSecondary">Strategy Simulation</p>
                </div>
              </div>
              <button className="p-2 text-dark-textSecondary hover:text-accent hover:bg-accent/10 rounded-lg transition-colors duration-base">
                <Play className="h-4 w-4" />
              </button>
            </div>
            <p className="text-dark-textSecondary leading-relaxed mb-4">
              {simulator.scenarioDefinition}
            </p>
            {simulator.results && (
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-accent" />
                  <span className="text-dark-textSecondary">Growth: {simulator.results.scenario1?.userGrowth}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span className="text-dark-textSecondary">Revenue: {simulator.results.scenario1?.revenue}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {simulators.length === 0 && (
        <div className="text-center py-12">
          <Zap className="h-12 w-12 text-dark-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-textPrimary mb-2">No simulations yet</h3>
          <p className="text-dark-textSecondary mb-4">
            Create your first strategy simulation to explore different scenarios.
          </p>
          <button
            onClick={() => setShowNewSimulatorForm(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
          >
            <Plus className="h-4 w-4" />
            Create Simulation
          </button>
        </div>
      )}
    </div>
  )
}