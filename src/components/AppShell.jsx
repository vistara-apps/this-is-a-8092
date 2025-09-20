import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  Brain, 
  Settings, 
  Zap, 
  TrendingUp,
  Menu,
  X,
  User,
  Crown
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Insights', href: '/insights', icon: Brain },
  { name: 'Frameworks', href: '/frameworks', icon: Settings },
  { name: 'Simulators', href: '/simulators', icon: Zap },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, currentProject } = useApp()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-dark-surface border-r border-dark-border">
          <SidebarContent onClose={() => setSidebarOpen(false)} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col bg-dark-surface border-r border-dark-border">
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Top navigation */}
        <div className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-sm border-b border-dark-border">
          <div className="flex h-16 items-center gap-x-4 px-4 sm:gap-x-6 sm:px-6 lg:px-8">
            <button
              type="button"
              className="lg:hidden text-dark-textSecondary hover:text-dark-textPrimary"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>

            <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
              <div className="flex items-center gap-x-4 lg:gap-x-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium text-dark-textPrimary">
                    {currentProject?.name || 'No Project Selected'}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-x-4 lg:gap-x-6 ml-auto">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-md">
                    <Crown className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium text-accent">{user?.subscriptionTier}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-dark-textSecondary" />
                    <span className="text-sm text-dark-textSecondary">{user?.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

function SidebarContent({ onClose }) {
  const location = useLocation()

  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4">
      <div className="flex h-16 shrink-0 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-dark-textPrimary">Stratagem AI</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-dark-textSecondary hover:text-dark-textPrimary">
            <X className="h-6 w-6" />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul className="-mx-2 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <li key={item.name}>
                    <NavLink
                      to={item.href}
                      className={`group flex gap-x-3 rounded-md p-3 text-sm leading-6 font-semibold transition-all duration-base ${
                        isActive
                          ? 'bg-accent/10 text-accent border border-accent/20'
                          : 'text-dark-textSecondary hover:text-dark-textPrimary hover:bg-dark-border/50'
                      }`}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {item.name}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  )
}