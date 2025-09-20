import React from 'react'
import { Users, DollarSign, Target, Star, Brain, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import MetricCard from '../components/MetricCard'
import ChartPlot from '../components/ChartPlot'
import InsightCard from '../components/InsightCard'

export default function Dashboard() {
  const { dashboardMetrics, insights } = useApp()

  const chartConfig = {
    lines: [
      { key: 'users', name: 'Users' },
      { key: 'revenue', name: 'Revenue' }
    ]
  }

  const recentInsights = insights.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Dashboard</h1>
          <p className="text-dark-textSecondary mt-1">
            Real-time insights and strategic overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-lg">
            <Brain className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">AI Insights Active</span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="User Growth"
          value={dashboardMetrics.userGrowth}
          change={5.2}
          format="percentage"
          icon={Users}
        />
        <MetricCard
          title="Revenue"
          value={dashboardMetrics.revenue}
          change={12.5}
          format="currency"
          icon={DollarSign}
        />
        <MetricCard
          title="Retention Rate"
          value={dashboardMetrics.retention}
          change={2.1}
          format="percentage"
          icon={Target}
        />
        <MetricCard
          title="Satisfaction Score"
          value={dashboardMetrics.satisfaction}
          change={0.3}
          format="rating"
          icon={Star}
        />
      </div>

      {/* Charts and Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Growth Trends Chart */}
        <div className="lg:col-span-2">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold text-dark-textPrimary">Growth Trends</h2>
            </div>
            <ChartPlot
              variant="area"
              data={dashboardMetrics.trends}
              config={{
                xKey: 'month',
                areas: [
                  { key: 'users', name: 'Users' },
                  { key: 'revenue', name: 'Revenue' }
                ]
              }}
            />
          </div>
        </div>

        {/* Recent Insights */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-dark-textPrimary flex items-center gap-2">
            <Brain className="h-5 w-5 text-accent" />
            Recent Insights
          </h2>
          {recentInsights.map((insight) => (
            <InsightCard
              key={insight.insightId}
              variant="dataPoint"
              insight={insight}
            />
          ))}
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
        <h2 className="text-xl font-semibold text-dark-textPrimary mb-6">Performance Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-medium text-dark-textPrimary mb-4">User Engagement</h3>
            <ChartPlot
              variant="bar"
              data={[
                { metric: 'Daily Active', value: 2350 },
                { metric: 'Weekly Active', value: 8420 },
                { metric: 'Monthly Active', value: 18500 }
              ]}
              config={{
                xKey: 'metric',
                bars: [{ key: 'value', name: 'Users' }]
              }}
            />
          </div>
          <div>
            <h3 className="text-lg font-medium text-dark-textPrimary mb-4">Revenue Distribution</h3>
            <ChartPlot
              variant="pie"
              data={[
                { name: 'Free Tier', value: 45 },
                { name: 'Pro Tier', value: 35 },
                { name: 'Enterprise', value: 20 }
              ]}
              config={{ valueKey: 'value' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}