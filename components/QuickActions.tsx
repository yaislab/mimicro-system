'use client'

import { ClockIcon, MapPinIcon, BellIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'

export function QuickActions() {
  const actions = [
    {
      id: 'nearby',
      title: 'Últimos micros cerca de mí',
      description: 'Ver micros disponibles',
      icon: ClockIcon,
      color: 'bg-primary-500',
      href: '/nearby'
    },
    {
      id: 'plan-route',
      title: 'Planificar ruta',
      description: 'Origen y destino',
      icon: MapPinIcon,
      color: 'bg-success-500',
      href: '/plan-route'
    },
    {
      id: 'notifications',
      title: 'Configurar alertas',
      description: 'Notificaciones push',
      icon: BellIcon,
      color: 'bg-warning-500',
      href: '/notifications'
    },
    {
      id: 'report',
      title: 'Reportar problema',
      description: 'Micro fuera de ruta',
      icon: ExclamationTriangleIcon,
      color: 'bg-danger-500',
      href: '/report'
    }
  ]

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
        Acciones rápidas
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.id}
              className="card p-4 text-left hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${action.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-neutral-900 dark:text-neutral-100 mb-1">
                    {action.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {action.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
