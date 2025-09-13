'use client'

import { useState } from 'react'
import { BellIcon, ClockIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

interface Notification {
  id: number
  type: 'bus_arrival' | 'last_trip' | 'incident' | 'system'
  title: string
  message: string
  time: string
  isRead: boolean
  priority: 'high' | 'medium' | 'low'
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'bus_arrival',
      title: 'Tu micro llega en 5 min',
      message: 'Línea 35 está llegando a tu parada',
      time: 'Hace 2 min',
      isRead: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'last_trip',
      title: 'Última unidad disponible',
      message: 'Línea 12 - Última corrida del día en 10 min',
      time: 'Hace 15 min',
      isRead: false,
      priority: 'high'
    },
    {
      id: 3,
      type: 'incident',
      title: 'Desvío reportado',
      message: 'Línea 35 con desvío por obras en Av. Principal',
      time: 'Hace 1 hora',
      isRead: true,
      priority: 'medium'
    },
    {
      id: 4,
      type: 'system',
      title: 'Nueva funcionalidad',
      message: 'Ahora puedes reportar el estado de los micros',
      time: 'Ayer',
      isRead: true,
      priority: 'low'
    }
  ])

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'bus_arrival':
        return <ClockIcon className="h-5 w-5 text-success-500" />
      case 'last_trip':
        return <ExclamationTriangleIcon className="h-5 w-5 text-warning-500" />
      case 'incident':
        return <ExclamationTriangleIcon className="h-5 w-5 text-danger-500" />
      case 'system':
        return <CheckCircleIcon className="h-5 w-5 text-primary-500" />
      default:
        return <BellIcon className="h-5 w-5 text-neutral-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-danger-500'
      case 'medium':
        return 'border-l-warning-500'
      case 'low':
        return 'border-l-primary-500'
      default:
        return 'border-l-neutral-300'
    }
  }

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    )
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-800 shadow-sm border-b border-neutral-200 dark:border-neutral-700">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary-500">Alertas</h1>
            {unreadCount > 0 && (
              <span className="bg-danger-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                {unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Configuración de notificaciones */}
      <div className="px-4 py-4">
        <div className="card p-4">
          <h2 className="font-semibold mb-3 text-neutral-900 dark:text-neutral-100">
            Configuración de alertas
          </h2>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Llegada de micros</p>
                <p className="text-xs text-neutral-500">Notificar cuando el micro esté llegando</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Última corrida</p>
                <p className="text-xs text-neutral-500">Alertar sobre última unidad del día</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Incidentes y desvíos</p>
                <p className="text-xs text-neutral-500">Reportes de problemas en rutas</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de notificaciones */}
      <div className="px-4 pb-6">
        <h2 className="font-semibold mb-4 text-neutral-900 dark:text-neutral-100">
          Notificaciones recientes
        </h2>
        
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`card p-4 border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.isRead ? 'bg-primary-50 dark:bg-primary-900/20' : ''
              }`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`font-medium text-sm ${
                      !notification.isRead ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-700 dark:text-neutral-300'
                    }`}>
                      {notification.title}
                    </h3>
                    <span className="text-xs text-neutral-500">
                      {notification.time}
                    </span>
                  </div>
                  
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {notification.message}
                  </p>
                  
                  {!notification.isRead && (
                    <div className="mt-2">
                      <span className="inline-block w-2 h-2 bg-primary-500 rounded-full"></span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
