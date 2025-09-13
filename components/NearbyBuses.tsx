'use client'

import { useState } from 'react'
import { ClockIcon, MapPinIcon, BellIcon } from '@heroicons/react/24/outline'

interface Bus {
  id: number
  line: string
  destination: string
  eta: number
  status: 'vacant' | 'medium' | 'full'
  distance: number
  isLastTrip: boolean
}

export function NearbyBuses() {
  const [buses] = useState<Bus[]>([
    {
      id: 1,
      line: 'Línea 35',
      destination: 'Centro → Universidad',
      eta: 3,
      status: 'vacant',
      distance: 0.2,
      isLastTrip: false
    },
    {
      id: 2,
      line: 'Línea 12',
      destination: 'Mall → Terminal',
      eta: 7,
      status: 'medium',
      distance: 0.5,
      isLastTrip: false
    },
    {
      id: 3,
      line: 'Línea 35',
      destination: 'Universidad → Centro',
      eta: 12,
      status: 'full',
      distance: 0.8,
      isLastTrip: true
    }
  ])

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'vacant':
        return {
          color: 'text-success-500',
          bgColor: 'bg-success-100',
          text: 'Vacío',
          emoji: '🟢'
        }
      case 'medium':
        return {
          color: 'text-warning-500',
          bgColor: 'bg-warning-100',
          text: 'Medio',
          emoji: '🟡'
        }
      case 'full':
        return {
          color: 'text-danger-500',
          bgColor: 'bg-danger-100',
          text: 'Lleno',
          emoji: '🔴'
        }
      default:
        return {
          color: 'text-neutral-500',
          bgColor: 'bg-neutral-100',
          text: 'Desconocido',
          emoji: '⚪'
        }
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
        Micros cercanos
      </h2>
      <div className="space-y-3">
        {buses.map((bus) => {
          const statusInfo = getStatusInfo(bus.status)
          return (
            <div key={bus.id} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {bus.line}
                  </div>
                  {bus.isLastTrip && (
                    <span className="bg-warning-100 text-warning-800 px-2 py-1 rounded-full text-xs font-medium">
                      Última corrida
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-1 text-sm text-neutral-500">
                  <ClockIcon className="h-4 w-4" />
                  <span>{bus.eta} min</span>
                </div>
              </div>
              
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                {bus.destination}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{statusInfo.emoji}</span>
                  <span className={`text-sm font-medium ${statusInfo.color}`}>
                    {statusInfo.text}
                  </span>
                  <span className="text-xs text-neutral-500">
                    ({bus.distance} km)
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-neutral-400 hover:text-primary-500 transition-colors">
                    <MapPinIcon className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-neutral-400 hover:text-primary-500 transition-colors">
                    <BellIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
