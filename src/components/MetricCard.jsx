import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function MetricCard({ title, value, change, icon: Icon, format = 'number' }) {
  const formatValue = (val) => {
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
          maximumFractionDigits: 1
        }).format(val)
      case 'percentage':
        return `${val}%`
      case 'rating':
        return `${val}/5`
      default:
        return new Intl.NumberFormat('en-US', {
          notation: 'compact',
          maximumFractionDigits: 1
        }).format(val)
    }
  }

  const isPositive = change && change > 0
  const TrendIcon = isPositive ? TrendingUp : TrendingDown

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-6 hover:border-accent/30 transition-colors duration-base">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-dark-textSecondary">{title}</p>
          <p className="text-3xl font-bold text-dark-textPrimary mt-2">
            {formatValue(value)}
          </p>
          {change && (
            <div className={`flex items-center gap-1 mt-2 ${isPositive ? 'text-accent' : 'text-red-400'}`}>
              <TrendIcon className="h-4 w-4" />
              <span className="text-sm font-medium">
                {Math.abs(change)}% {isPositive ? 'increase' : 'decrease'}
              </span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon className="h-6 w-6 text-accent" />
          </div>
        )}
      </div>
    </div>
  )
}