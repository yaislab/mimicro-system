'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, MapPinIcon } from '@heroicons/react/24/outline'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = "Buscar..." }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="relative">
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`input-field pl-10 pr-4 py-3 text-base ${
            isFocused ? 'ring-2 ring-primary-500 border-primary-500' : ''
          }`}
        />
      </div>
      
      {/* Sugerencias de búsqueda */}
      {isFocused && value && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 z-10">
          <div className="p-2">
            <div className="flex items-center p-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-lg cursor-pointer">
              <MapPinIcon className="h-5 w-5 text-neutral-400 mr-3" />
              <div>
                <p className="font-medium">Casa</p>
                <p className="text-sm text-neutral-500">Av. Principal 123</p>
              </div>
            </div>
            <div className="flex items-center p-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-lg cursor-pointer">
              <MapPinIcon className="h-5 w-5 text-neutral-400 mr-3" />
              <div>
                <p className="font-medium">Universidad</p>
                <p className="text-sm text-neutral-500">Campus Central</p>
              </div>
            </div>
            <div className="flex items-center p-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-lg cursor-pointer">
              <MapPinIcon className="h-5 w-5 text-neutral-400 mr-3" />
              <div>
                <p className="font-medium">Trabajo</p>
                <p className="text-sm text-neutral-500">Centro Comercial</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
