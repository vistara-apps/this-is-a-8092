import React from 'react'
import { Brain, TrendingUp, Clock, Database } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function InsightCard({ variant = 'summary', insight, className = '' }) {
  const getIcon = () => {
    switch (insight?.dataSource?.toLowerCase()) {
      case 'user analytics':
        return TrendingUp
      case 'market analysis':
        return Database
      case 'ai analysis':
        return Brain
      default:
        return Brain
    }
  }

  const Icon = getIcon()

  if (variant === 'dataPoint') {
    return (
      <div className={`bg-dark-surface border border-dark-border rounded-lg p-4 ${className}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon className="h-4 w-4 text-accent" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-dark-textPrimary">{insight?.dataSource}</h4>
            <p className="text-xs text-dark-textSecondary">
              {formatDistanceToNow(new Date(insight?.timestamp), { addSuffix: true })}
            </p>
          </div>
        </div>
        <p className="text-sm text-dark-textPrimary leading-relaxed">
          {insight?.synthesizedText}
        </p>
      </div>
    )
  }

  return (
    <div className={`gradient-border ${className}`}>
      <div className="gradient-border-content p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center shrink-0">
            <Icon className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-dark-textPrimary">{insight?.dataSource}</h3>
              <div className="flex items-center gap-1 text-xs text-dark-textSecondary">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(new Date(insight?.timestamp), { addSuffix: true })}
              </div>
            </div>
            <p className="text-dark-textSecondary leading-relaxed">
              {insight?.synthesizedText}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}