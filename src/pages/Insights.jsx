import React, { useState } from 'react'
import { Brain, Sparkles, Search, Plus, Loader2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import InsightCard from '../components/InsightCard'

export default function Insights() {
  const { insights, generateAIInsight, isGeneratingInsight } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [newInsightPrompt, setNewInsightPrompt] = useState('')
  const [showNewInsightForm, setShowNewInsightForm] = useState(false)

  const filteredInsights = insights.filter(insight =>
    insight.synthesizedText.toLowerCase().includes(searchTerm.toLowerCase()) ||
    insight.dataSource.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleGenerateInsight = async (e) => {
    e.preventDefault()
    if (!newInsightPrompt.trim()) return

    await generateAIInsight(newInsightPrompt)
    setNewInsightPrompt('')
    setShowNewInsightForm(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">AI Insights</h1>
          <p className="text-dark-textSecondary mt-1">
            Automated data synthesis and strategic recommendations
          </p>
        </div>
        <button
          onClick={() => setShowNewInsightForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
        >
          <Plus className="h-4 w-4" />
          Generate New Insight
        </button>
      </div>

      {/* New Insight Form */}
      {showNewInsightForm && (
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <form onSubmit={handleGenerateInsight} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                What would you like insights about?
              </label>
              <textarea
                value={newInsightPrompt}
                onChange={(e) => setNewInsightPrompt(e.target.value)}
                placeholder="e.g., Analyze user engagement trends for the past quarter..."
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                rows={3}
                disabled={isGeneratingInsight}
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isGeneratingInsight || !newInsightPrompt.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-white rounded-lg font-medium transition-colors duration-base"
              >
                {isGeneratingInsight ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Insight
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNewInsightForm(false)
                  setNewInsightPrompt('')
                }}
                className="px-4 py-2 text-dark-textSecondary hover:text-dark-textPrimary transition-colors duration-base"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-textSecondary" />
        <input
          type="text"
          placeholder="Search insights..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-dark-surface border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      {/* Insights Grid */}
      <div className="space-y-6">
        {filteredInsights.length === 0 ? (
          <div className="text-center py-12">
            <Brain className="h-12 w-12 text-dark-textSecondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-dark-textPrimary mb-2">No insights found</h3>
            <p className="text-dark-textSecondary mb-4">
              {searchTerm ? 'Try adjusting your search terms.' : 'Generate your first AI insight to get started.'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowNewInsightForm(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
              >
                <Plus className="h-4 w-4" />
                Generate Insight
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredInsights.map((insight) => (
              <InsightCard
                key={insight.insightId}
                variant="summary"
                insight={insight}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}