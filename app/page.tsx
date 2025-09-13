'use client'

import { useState } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { QuickActions } from '@/components/QuickActions'
import { NearbyBuses } from '@/components/NearbyBuses'
import { FrequentDestinations } from '@/components/FrequentDestinations'
import { MapIcon, MapPinIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen">
      {/* Header con buscador */}
      <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
        <div className="px-4 py-4">
          <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-center mb-4 text-primary-500">
              MiMicro
            </h1>
            <SearchBar 
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="¿A dónde quieres ir?"
            />
          </div>
        </div>
      </div>

      {/* Sección de ubicación simplificada */}
      <div className="h-96 md:h-[500px] relative bg-gradient-to-br from-primary-50 to-success-50 dark:from-primary-900/20 dark:to-success-900/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapIcon className="h-12 w-12 text-primary-500" />
            </div>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Mapa Interactivo
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              Funcionalidad de mapa disponible próximamente
            </p>
            <button className="btn-primary flex items-center space-x-2 mx-auto">
              <MapPinIcon className="h-5 w-5" />
              <span>Usar mi ubicación</span>
            </button>
          </div>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="px-4 py-6">
        <QuickActions />
      </div>

      {/* Micros cercanos */}
      <div className="px-4 pb-6">
        <NearbyBuses />
      </div>

      {/* Destinos frecuentes */}
      <div className="px-4 pb-6">
        <FrequentDestinations />
      </div>
    </div>
  )
}
