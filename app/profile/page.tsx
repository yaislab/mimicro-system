'use client'

import { useState } from 'react'
import { UserIcon, MapPinIcon, GlobeAltIcon, CogIcon, HeartIcon, StarIcon } from '@heroicons/react/24/outline'

interface FavoriteDestination {
  id: number
  name: string
  address: string
  type: 'home' | 'work' | 'university' | 'other'
}

export default function ProfilePage() {
  const [language, setLanguage] = useState('es')
  const [darkMode, setDarkMode] = useState(false)
  const [favorites] = useState<FavoriteDestination[]>([
    { id: 1, name: 'Casa', address: 'Av. Principal 123', type: 'home' },
    { id: 2, name: 'Universidad', address: 'Campus Central', type: 'university' },
    { id: 3, name: 'Trabajo', address: 'Centro Comercial', type: 'work' }
  ])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'home':
        return '🏠'
      case 'work':
        return '💼'
      case 'university':
        return '🎓'
      default:
        return '📍'
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-primary-500">Perfil</h1>
        </div>
      </div>

      {/* Información del usuario */}
      <div className="px-4 py-6">
        <div className="card p-6 text-center mb-6">
          <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserIcon className="h-10 w-10 text-primary-500" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
            Usuario MiMicro
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400">
            Miembro desde enero 2024
          </p>
        </div>

        {/* Configuraciones */}
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100 flex items-center">
              <CogIcon className="h-5 w-5 mr-2" />
              Configuración
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <GlobeAltIcon className="h-5 w-5 text-neutral-400" />
                  <div>
                    <p className="font-medium text-sm">Idioma</p>
                    <p className="text-xs text-neutral-500">Español / English</p>
                  </div>
                </div>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-neutral-100 dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg px-3 py-1 text-sm"
                >
                  <option value="es">Español</option>
                  <option value="en">English</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 bg-neutral-400 rounded"></div>
                  <div>
                    <p className="font-medium text-sm">Modo oscuro</p>
                    <p className="text-xs text-neutral-500">Tema para viajes nocturnos</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Destinos favoritos */}
          <div className="card p-4">
            <h3 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100 flex items-center">
              <HeartIcon className="h-5 w-5 mr-2" />
              Destinos favoritos
            </h3>
            
            <div className="space-y-3">
              {favorites.map((favorite) => (
                <div key={favorite.id} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{getTypeIcon(favorite.type)}</span>
                    <div>
                      <p className="font-medium text-sm">{favorite.name}</p>
                      <p className="text-xs text-neutral-500">{favorite.address}</p>
                    </div>
                  </div>
                  <button className="text-neutral-400 hover:text-danger-500 transition-colors">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
              
              <button className="w-full p-3 border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg text-neutral-500 hover:border-primary-500 hover:text-primary-500 transition-colors">
                + Agregar destino favorito
              </button>
            </div>
          </div>

          {/* Accesibilidad */}
          <div className="card p-4">
            <h3 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100 flex items-center">
              <StarIcon className="h-5 w-5 mr-2" />
              Accesibilidad
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Texto más grande</p>
                  <p className="text-xs text-neutral-500">Aumentar tamaño de fuente</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Alto contraste</p>
                  <p className="text-xs text-neutral-500">Mejorar visibilidad</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Información de la app */}
          <div className="card p-4">
            <h3 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
              Información
            </h3>
            
            <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <p>Versión: 1.0.0</p>
              <p>Última actualización: Enero 2024</p>
              <p className="pt-2">
                <button className="text-primary-500 hover:text-primary-600 transition-colors">
                  Términos y condiciones
                </button>
              </p>
              <p>
                <button className="text-primary-500 hover:text-primary-600 transition-colors">
                  Política de privacidad
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
