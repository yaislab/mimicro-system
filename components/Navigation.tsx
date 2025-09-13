'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { 
  HomeIcon, 
  MapIcon, 
  BellIcon, 
  UserIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline'

export function Navigation() {
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('home')

  const navigationItems = [
    { id: 'home', label: 'Inicio', icon: HomeIcon, href: '/' },
    { id: 'routes', label: 'Rutas', icon: MapIcon, href: '/routes' },
    { id: 'notifications', label: 'Alertas', icon: BellIcon, href: '/notifications' },
    { id: 'profile', label: 'Perfil', icon: UserIcon, href: '/profile' },
  ]

  return (
    <>
      {/* Top Navigation */}
      <nav className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary-500">MiMicro</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
              >
                {theme === 'dark' ? (
                  <SunIcon className="h-5 w-5" />
                ) : (
                  <MoonIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 z-50">
        <div className="flex justify-around">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center py-3 px-4 transition-colors ${
                  activeTab === item.id
                    ? 'text-primary-500'
                    : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                <Icon className="h-6 w-6 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
