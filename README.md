# MiMicro MVP - Frontend

**"Tu ruta clara, a cualquier hora"**

MiMicro es una aplicación móvil para encontrar y planificar viajes en transporte público (micros) con información en tiempo real.

## 🚀 Características del MVP

### 1. Pantalla de Inicio (Home)
- **Mapa interactivo** con micros en tiempo real usando OpenStreetMap
- **Buscador inteligente** con sugerencias de destinos frecuentes
- **Botón rápido** para ver últimos micros cerca del usuario
- **Atajos** a destinos frecuentes (casa, universidad, trabajo)

### 2. Planificación de Ruta
- Selección de origen y destino
- Múltiples opciones de rutas con:
  - Tiempo estimado de llegada
  - Ruta paso a paso
  - Información de última unidad disponible
  - Estado de ocupación (Vacío 🟢 / Medio 🟡 / Lleno 🔴)
- Alternativas: taxi, caminar

### 3. Detalle de Ruta
- Mapa con línea resaltada
- Tiempo en minutos hasta la llegada
- Estado de ocupación en tiempo real
- Botón "Notificarme cuando esté llegando"

### 4. Vista de Paradas
- Lista de paradas cercanas
- Micros que pasan por cada parada y su ETA
- Indicador de última corrida del día

### 5. Alertas y Notificaciones
- Notificaciones push para llegada de micros
- Alertas de última unidad disponible
- Reportes de incidentes o desvíos

### 6. Perfil de Usuario
- Configuración de idioma (Español/Inglés)
- Destinos frecuentes guardados
- Configuración de accesibilidad
- Modo oscuro para viajes nocturnos

### 7. Funcionalidades Colaborativas
- Botón "Reportar estado del micro"
- Sistema básico de reputación para reportes

## 🎨 Paleta de Colores

- **Azul eléctrico** (#0066FF): Tecnología, confianza, fiabilidad
- **Verde lima** (#32D74B): Disponibilidad, "micro libre"
- **Amarillo ámbar** (#FFCC00): Advertencia, última unidad, casi lleno
- **Rojo coral** (#FF3B30): Micro lleno o fuera de servicio
- **Gris suave** (#F2F2F7): Fondos y contraste neutro

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 14 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Mapas**: React Leaflet + OpenStreetMap
- **Iconos**: Heroicons
- **Tema**: next-themes (modo oscuro)
- **Componentes**: Headless UI

## 📱 Diseño UX/UI

### Principios Clave
- **"Un vistazo = decisión rápida"**
- Mapa centralizado como elemento principal
- Iconografía clara con colores de ocupación
- Diseño minimalista: máximo 2 toques para planear un viaje
- Tipografía moderna (Inter)
- Modo oscuro para viajes nocturnos

### Sistema de Estados
- 🟢 **Vacío**: Micro con espacio disponible
- 🟡 **Medio**: Micro con ocupación moderada
- 🔴 **Lleno**: Micro sin espacio disponible

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd mimicro-mvp
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
# o
yarn dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

### Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run start    # Servidor de producción
npm run lint     # Linter de código
```

## 📁 Estructura del Proyecto

```
mimicro-mvp/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── routes/            # Página de planificación
│   ├── notifications/     # Página de alertas
│   └── profile/           # Página de perfil
├── components/            # Componentes reutilizables
│   ├── MapContainer.tsx   # Contenedor del mapa
│   ├── Map.tsx           # Componente del mapa
│   ├── SearchBar.tsx     # Barra de búsqueda
│   ├── Navigation.tsx    # Navegación principal
│   ├── QuickActions.tsx  # Acciones rápidas
│   ├── NearbyBuses.tsx   # Micros cercanos
│   ├── FrequentDestinations.tsx # Destinos frecuentes
│   └── ThemeProvider.tsx # Proveedor de tema
├── public/               # Archivos estáticos
├── package.json         # Dependencias del proyecto
├── tailwind.config.js   # Configuración de Tailwind
├── tsconfig.json        # Configuración de TypeScript
└── README.md           # Documentación
```

## 🔧 Configuración de Desarrollo

### Variables de Entorno
Crear archivo `.env.local`:
```env
NEXT_PUBLIC_MAP_API_KEY=your_map_api_key_here
```

### Configuración de Tailwind
El proyecto incluye una configuración personalizada de Tailwind con:
- Paleta de colores personalizada para MiMicro
- Fuentes personalizadas (Inter)
- Animaciones personalizadas
- Modo oscuro integrado

## 📱 Responsive Design

La aplicación está optimizada para:
- **Móviles**: 320px - 768px
- **Tablets**: 768px - 1024px
- **Desktop**: 1024px+

## 🌙 Modo Oscuro

Implementado con `next-themes`:
- Cambio automático según preferencias del sistema
- Toggle manual en la navegación
- Estilos optimizados para viajes nocturnos
- Mapa con filtros para modo oscuro

## 🗺️ Integración de Mapas

- **Proveedor**: OpenStreetMap (gratuito)
- **Librería**: React Leaflet
- **Características**:
  - Marcadores de micros con estado de ocupación
  - Click para seleccionar ubicación
  - Geolocalización del usuario
  - Modo oscuro del mapa

## 🔔 Sistema de Notificaciones

- Configuración granular de alertas
- Notificaciones push (preparado para implementación)
- Diferentes tipos: llegada, última corrida, incidentes
- Prioridades: alta, media, baja

## ♿ Accesibilidad

- Soporte para lectores de pantalla
- Alto contraste disponible
- Texto más grande opcional
- Navegación por teclado
- Colores con suficiente contraste

## 🚧 Próximas Funcionalidades

### Fase 2
- [ ] Integración con API real de transporte
- [ ] Notificaciones push nativas
- [ ] Historial de viajes
- [ ] Compartir ubicación en tiempo real
- [ ] Integración con bicicletas públicas

### Fase 3
- [ ] Sistema de reputación avanzado
- [ ] Chat comunitario por ruta
- [ ] Predicción de llegada con IA
- [ ] Integración con otros medios de transporte

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Contacto

- **Equipo**: MiMicro Team
- **Email**: contacto@mimicro.app
- **Website**: https://mimicro.app

---

**MiMicro** - Tu ruta clara, a cualquier hora 🚌✨
