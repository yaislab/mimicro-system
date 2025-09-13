'use client'

import { useState } from 'react'
import { HomeIcon, AcademicCapIcon, BriefcaseIcon, PlusIcon } from '@heroicons/react/24/outline'

interface Destination {
  id: number
  name: string
  address: string
  icon: any
  color: string
  eta?: number
}

export function FrequentDestinations() {
  const [destinations] = useState<Destination[]>([
    {
      id: 1,
      name: 'Casa',
      address: 'Av. Principal 123',
      icon: HomeIcon,
      color: 'bg-primary-500',
      eta: 15
    },
    {
      id: 2,
      name: 'Universidad',
      address: 'Campus Central',
      icon: AcademicCapIcon,
      color: 'bg-success-500',
      eta: 8
    },
    {
      id: 3,
      name: 'Trabajo',
      address: 'Centro Comercial',
      icon: BriefcaseIcon,
      color: 'bg-warning-500',
      eta: 12
    }
  ])

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
        Destinos frecuentes
      </h2>
      <div className="space-y-3">
        {destinations.map((destination) => {
          const Icon = destination.icon
          return (
            <button
              key={destination.id}
              className="card p-4 w-full text-left hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg ${destination.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                    {destination.name}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {destination.address}
                  </p>
                </div>
                {destination.eta && (
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary-500">
                      {destination.eta} min
                    </p>
                    <p className="text-xs text-neutral-500">
                      ETA
                    </p>
                  </div>
                )}
              </div>
            </button>
          )
        })}
        
        {/* Botón para agregar nuevo destino */}
        <button className="card p-4 w-full text-left hover:shadow-md transition-shadow duration-200 group border-2 border-dashed border-neutral-300 dark:border-neutral-600 hover:border-primary-500">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-700 text-neutral-500 group-hover:bg-primary-100 group-hover:text-primary-500 transition-colors duration-200">
              <PlusIcon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-neutral-600 dark:text-neutral-400 group-hover:text-primary-500 transition-colors">
                Agregar destino
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Guardar ubicación frecuente
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}
