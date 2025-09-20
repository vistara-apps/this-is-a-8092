import React, { useState } from 'react'
import { Settings, Plus, Edit3, Eye, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDistanceToNow } from 'date-fns'

const FRAMEWORK_TEMPLATES = [
  {
    name: 'SWOT Analysis',
    description: 'Analyze Strengths, Weaknesses, Opportunities, and Threats',
    definition: 'A strategic planning technique to evaluate internal strengths/weaknesses and external opportunities/threats.'
  },
  {
    name: 'RICE Scoring',
    description: 'Prioritize features using Reach, Impact, Confidence, Effort',
    definition: 'A prioritization framework that scores initiatives based on their potential reach, impact, confidence level, and effort required.'
  },
  {
    name: 'Eisenhower Matrix',
    description: 'Prioritize tasks by urgency and importance',
    definition: 'A decision-making framework that categorizes tasks into four quadrants based on urgency and importance.'
  },
  {
    name: 'OKRs Framework',
    description: 'Set and track Objectives and Key Results',
    definition: 'A goal-setting framework that defines objectives and measurable key results to track progress.'
  }
]

export default function Frameworks() {
  const { frameworks, createFramework } = useApp()
  const [showNewFrameworkForm, setShowNewFrameworkForm] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [customFramework, setCustomFramework] = useState({ name: '', definition: '' })

  const handleCreateFramework = (e) => {
    e.preventDefault()
    if (selectedTemplate) {
      createFramework(selectedTemplate.name, selectedTemplate.definition)
    } else if (customFramework.name && customFramework.definition) {
      createFramework(customFramework.name, customFramework.definition)
    }
    
    setShowNewFrameworkForm(false)
    setSelectedTemplate(null)
    setCustomFramework({ name: '', definition: '' })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Decision Frameworks</h1>
          <p className="text-dark-textSecondary mt-1">
            Structured approaches to complex decision-making
          </p>
        </div>
        <button
          onClick={() => setShowNewFrameworkForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
        >
          <Plus className="h-4 w-4" />
          New Framework
        </button>
      </div>

      {/* New Framework Form */}
      {showNewFrameworkForm && (
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-dark-textPrimary mb-6">Create New Framework</h3>
          
          {/* Templates */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-dark-textPrimary mb-3">Choose a Template</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FRAMEWORK_TEMPLATES.map((template) => (
                <button
                  key={template.name}
                  onClick={() => setSelectedTemplate(template)}
                  className={`text-left p-4 border rounded-lg transition-colors duration-base ${
                    selectedTemplate?.name === template.name
                      ? 'border-accent bg-accent/10'
                      : 'border-dark-border hover:border-accent/30 bg-dark-bg'
                  }`}
                >
                  <h5 className="font-medium text-dark-textPrimary">{template.name}</h5>
                  <p className="text-sm text-dark-textSecondary mt-1">{template.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-dark-border pt-6">
            <h4 className="text-sm font-medium text-dark-textPrimary mb-3">Or Create Custom Framework</h4>
            <form onSubmit={handleCreateFramework} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                  Framework Name
                </label>
                <input
                  type="text"
                  value={customFramework.name}
                  onChange={(e) => setCustomFramework(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Custom Priority Matrix"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                  Definition & Criteria
                </label>
                <textarea
                  value={customFramework.definition}
                  onChange={(e) => setCustomFramework(prev => ({ ...prev, definition: e.target.value }))}
                  placeholder="Describe the framework's purpose, criteria, and how it should be used..."
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-textPrimary placeholder-dark-textSecondary focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                  rows={4}
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={!selectedTemplate && (!customFramework.name || !customFramework.definition)}
                  className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 disabled:bg-accent/50 text-white rounded-lg font-medium transition-colors duration-base"
                >
                  <Plus className="h-4 w-4" />
                  Create Framework
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewFrameworkForm(false)
                    setSelectedTemplate(null)
                    setCustomFramework({ name: '', definition: '' })
                  }}
                  className="px-4 py-2 text-dark-textSecondary hover:text-dark-textPrimary transition-colors duration-base"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Frameworks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {frameworks.map((framework) => (
          <div key={framework.frameworkId} className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-accent/30 transition-colors duration-base">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark-textPrimary">{framework.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-dark-textSecondary">
                    <span className={`px-2 py-1 rounded-full ${framework.isCustom ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                      {framework.isCustom ? 'Custom' : 'Template'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-dark-textSecondary hover:text-dark-textPrimary hover:bg-dark-border/50 rounded-lg transition-colors duration-base">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-dark-textSecondary hover:text-dark-textPrimary hover:bg-dark-border/50 rounded-lg transition-colors duration-base">
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="text-dark-textSecondary leading-relaxed">
              {framework.definition}
            </p>
          </div>
        ))}
      </div>

      {frameworks.length === 0 && (
        <div className="text-center py-12">
          <Settings className="h-12 w-12 text-dark-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-textPrimary mb-2">No frameworks yet</h3>
          <p className="text-dark-textSecondary mb-4">
            Create your first decision framework to get started with structured problem-solving.
          </p>
          <button
            onClick={() => setShowNewFrameworkForm(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors duration-base"
          >
            <Plus className="h-4 w-4" />
            Create Framework
          </button>
        </div>
      )}
    </div>
  )
}