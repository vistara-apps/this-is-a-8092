import React from 'react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const COLORS = ['hsl(160, 70%, 50%)', 'hsl(210, 95%, 55%)', 'hsl(280, 80%, 60%)', 'hsl(45, 90%, 55%)']

export default function ChartPlot({ variant = 'line', data, config, className = '' }) {
  const commonProps = {
    width: '100%',
    height: 300,
    data,
    margin: { top: 5, right: 30, left: 20, bottom: 5 }
  }

  const renderChart = () => {
    switch (variant) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 33%)" />
            <XAxis 
              dataKey={config?.xKey || 'month'} 
              stroke="hsl(215, 20%, 65%)"
              fontSize={12}
            />
            <YAxis stroke="hsl(215, 20%, 65%)" fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 13%, 23%)',
                border: '1px solid hsl(220, 13%, 33%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
            {config?.lines?.map((line, index) => (
              <Line
                key={line.key}
                type="monotone"
                dataKey={line.key}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
                dot={{ fill: COLORS[index % COLORS.length], strokeWidth: 2, r: 4 }}
              />
            ))}
          </LineChart>
        )

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 33%)" />
            <XAxis 
              dataKey={config?.xKey || 'month'} 
              stroke="hsl(215, 20%, 65%)"
              fontSize={12}
            />
            <YAxis stroke="hsl(215, 20%, 65%)" fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 13%, 23%)',
                border: '1px solid hsl(220, 13%, 33%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
            {config?.areas?.map((area, index) => (
              <Area
                key={area.key}
                type="monotone"
                dataKey={area.key}
                stroke={COLORS[index % COLORS.length]}
                fill={`${COLORS[index % COLORS.length]}20`}
                strokeWidth={2}
              />
            ))}
          </AreaChart>
        )

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 33%)" />
            <XAxis 
              dataKey={config?.xKey || 'month'} 
              stroke="hsl(215, 20%, 65%)"
              fontSize={12}
            />
            <YAxis stroke="hsl(215, 20%, 65%)" fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 13%, 23%)',
                border: '1px solid hsl(220, 13%, 33%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
            {config?.bars?.map((bar, index) => (
              <Bar
                key={bar.key}
                dataKey={bar.key}
                fill={COLORS[index % COLORS.length]}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        )

      case 'pie':
        return (
          <PieChart width={300} height={300}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={5}
              dataKey={config?.valueKey || 'value'}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 13%, 23%)',
                border: '1px solid hsl(220, 13%, 33%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
            />
          </PieChart>
        )

      default:
        return null
    }
  }

  return (
    <div className={`w-full ${className}`}>
      <ResponsiveContainer width="100%" height={300}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  )
}