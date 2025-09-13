'use client'

import { useState } from 'react'
import { ArrowRightIcon, ClockIcon, MapPinIcon, BellIcon } from '@heroicons/react/24/outline'
import { SearchBar } from '@/components/SearchBar'

interface RouteOption {
  id: number
  line: string
  duration: number
  transfers: number
  eta: number
  status: 'vacant' | 'medium' | 'full'
  isLastTrip: boolean
  steps: string[]
}

export default function RoutesPage() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [routeOptions] = useState<RouteOption[]>([
    {
      id: 1,
      line: 'Línea 35',
      duration: 25,
      transfers: 0,
      eta: 3,
      status: 'vacant',
      isLastTrip: false,
      steps: ['Caminar 2 min a parada', 'Tomar Línea 35', 'Bajar en destino']
    },
    {
      id: 2,
      line: 'Línea 12 + Línea 35',
      duration: 30,
      transfers: 1,
      eta: 5,
      status: 'medium',
      isLastTrip: false,
      steps: ['Caminar 3 min a parada', 'Tomar Línea 12', 'Transbordo en Terminal', 'Tomar Línea 35', 'Bajar en destino']
    },
    {
      id: 3,
      line: 'Línea 35',
      duration: 25,
      transfers: 0,
      eta: 12,
      status: 'full',
      isLastTrip: true,
      steps: ['Caminar 2 min a parada', 'Tomar Línea 35', 'Bajar en destino']
    }
  ])

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'vacant':
        return { color: 'text-success-500', text: 'Vacío', emoji: '🟢' }
      case 'medium':
        return { color: 'text-warning-500', text: 'Medio', emoji: '🟡' }
      case 'full':
        return { color: 'text-danger-500', text: 'Lleno', emoji: '🔴' }
      default:
        return { color: 'text-neutral-500', text: 'Desconocido', emoji: '⚪' }
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold mb-4 text-primary-500">Planificar Ruta</h1>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Origen
              </label>
              <SearchBar 
                value={origin}
                onChange={setOrigin}
                placeholder="¿Desde dónde?"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Destino
              </label>
              <SearchBar 
                value={destination}
                onChange={setDestination}
                placeholder="¿A dónde?"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Opciones de ruta */}
      <div className="px-4 py-6">
        <h2 className="text-lg font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
          Opciones de ruta
        </h2>
        
        <div className="space-y-4">
          {routeOptions.map((route) => {
            const statusInfo = getStatusInfo(route.status)
            return (
              <div key={route.id} className="card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {route.line}
                    </div>
                    {route.isLastTrip && (
                      <span className="bg-warning-100 text-warning-800 px-2 py-1 rounded-full text-xs font-medium">
                        Última corrida
                      </span>
                    )}
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary-500">{route.duration} min</p>
                    <p className="text-xs text-neutral-500">
                      {route.transfers === 0 ? 'Directo' : `${route.transfers} transbordo${route.transfers > 1 ? 's' : ''}`}
                    </p>
                  </div>
                </div>

                {/* Pasos de la ruta */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <ClockIcon className="h-4 w-4 text-neutral-400" />
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      Llega en {route.eta} min
                    </span>
                    <span className="text-sm">{statusInfo.emoji}</span>
                    <span className={`text-sm font-medium ${statusInfo.color}`}>
                      {statusInfo.text}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    {route.steps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-400">
                        <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                        <span>{step}</span>
                        {index < route.steps.length - 1 && (
                          <ArrowRightIcon className="h-3 w-3 text-neutral-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center justify-between">
                  <button className="btn-primary flex-1 mr-2">
                    Ver en mapa
                  </button>
                  <button className="p-3 text-neutral-400 hover:text-primary-500 transition-colors">
                    <BellIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Alternativas */}
        <div className="mt-6">
          <h3 className="text-md font-semibold mb-3 text-neutral-900 dark:text-neutral-100">
            Alternativas
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="card p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">🚕</div>
              <p className="text-sm font-medium">Taxi</p>
              <p className="text-xs text-neutral-500">15-20 min</p>
            </button>
            <button className="card p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">🚶</div>
              <p className="text-sm font-medium">Caminar</p>
              <p className="text-xs text-neutral-500">45 min</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
