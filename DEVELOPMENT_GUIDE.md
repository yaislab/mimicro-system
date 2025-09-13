# Guía de Desarrollo - MiMicro MVP

## 🚀 Inicio Rápido

### Instalación
```bash
# Clonar el repositorio
git clone <repository-url>
cd mimicro-mvp

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

### Acceso
- **Desarrollo**: http://localhost:3000
- **Producción**: `npm run build && npm run start`

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas
```
mimicro-mvp/
├── app/                    # Next.js App Router
│   ├── globals.css        # Estilos globales con Tailwind
│   ├── layout.tsx         # Layout principal con navegación
│   ├── page.tsx           # Página de inicio
│   ├── routes/            # Planificación de rutas
│   ├── notifications/     # Sistema de alertas
│   └── profile/           # Perfil de usuario
├── components/            # Componentes reutilizables
│   ├── MapContainer.tsx   # Contenedor del mapa
│   ├── Map.tsx           # Componente Leaflet
│   ├── SearchBar.tsx     # Barra de búsqueda
│   ├── Navigation.tsx    # Navegación principal
│   ├── QuickActions.tsx  # Acciones rápidas
│   ├── NearbyBuses.tsx   # Micros cercanos
│   ├── FrequentDestinations.tsx # Destinos favoritos
│   └── ThemeProvider.tsx # Proveedor de tema
└── public/               # Archivos estáticos
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores
```css
/* Colores principales */
--primary-500: #0066FF    /* Azul eléctrico */
--success-500: #32D74B    /* Verde lima */
--warning-500: #FFCC00    /* Amarillo ámbar */
--danger-500: #FF3B30     /* Rojo coral */
--neutral-50: #F2F2F7     /* Gris suave */
```

### Estados de Ocupación
- 🟢 **Vacío**: `bg-success-100 text-success-800`
- 🟡 **Medio**: `bg-warning-100 text-warning-800`
- 🔴 **Lleno**: `bg-danger-100 text-danger-800`

### Componentes Base
```typescript
// Botones
.btn-primary    // Botón principal azul
.btn-secondary  // Botón secundario gris

// Cards
.card          // Contenedor con sombra y bordes redondeados

// Inputs
.input-field   // Campo de entrada con focus states

// Estados
.status-indicator // Indicador de estado con colores
```

---

## 🗺️ Integración de Mapas

### Configuración de Leaflet
```typescript
// Map.tsx - Configuración básica
const Map = ({ center, zoom, selectedLocation, onLocationSelect }) => {
  return (
    <LeafletMap center={center} zoom={zoom}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapClickHandler onLocationSelect={onLocationSelect} />
      <BusMarkers />
    </LeafletMap>
  )
}
```

### Marcadores de Micros
```typescript
// Estados visuales
const getStatusColor = (status: string) => {
  switch (status) {
    case 'vacant': return '#32D74B'  // Verde
    case 'medium': return '#FFCC00'  // Amarillo
    case 'full': return '#FF3B30'    // Rojo
  }
}
```

---

## 🌙 Modo Oscuro

### Implementación
```typescript
// ThemeProvider.tsx
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

### Uso en Componentes
```typescript
// Clases condicionales
className="bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
```

### Configuración de Tailwind
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta personalizada
      }
    }
  }
}
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First */
sm: 640px   /* Tablets pequeñas */
md: 768px   /* Tablets */
lg: 1024px  /* Desktop pequeño */
xl: 1280px  /* Desktop */
```

### Navegación Adaptativa
- **Móvil**: Navegación inferior fija
- **Desktop**: Navegación superior

### Grids Responsivos
```typescript
// Grid de 2 columnas en móvil, 4 en desktop
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
```

---

## 🔧 Configuración de Desarrollo

### Variables de Entorno
```bash
# .env.local
NEXT_PUBLIC_MAP_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Scripts Disponibles
```json
{
  "scripts": {
    "dev": "next dev",           // Desarrollo
    "build": "next build",       // Construcción
    "start": "next start",       // Producción
    "lint": "next lint"          // Linter
  }
}
```

---

## 🧪 Testing

### Estructura de Tests
```
__tests__/
├── components/          # Tests de componentes
├── pages/              # Tests de páginas
└── utils/              # Tests de utilidades
```

### Ejemplo de Test
```typescript
// __tests__/components/SearchBar.test.tsx
import { render, screen } from '@testing-library/react'
import { SearchBar } from '@/components/SearchBar'

test('renders search bar with placeholder', () => {
  render(<SearchBar value="" onChange={() => {}} />)
  expect(screen.getByPlaceholderText(/buscar/i)).toBeInTheDocument()
})
```

---

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy de producción
vercel --prod
```

### Docker
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📊 Performance

### Optimizaciones Implementadas
- **Dynamic Imports**: Mapas cargados dinámicamente
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automático con Next.js
- **CSS Purging**: Tailwind elimina CSS no usado

### Métricas Objetivo
- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1

---

## 🐛 Debugging

### Herramientas de Desarrollo
- **React DevTools**: Inspección de componentes
- **Next.js DevTools**: Análisis de bundle
- **Tailwind DevTools**: Inspección de estilos

### Logs de Desarrollo
```typescript
// Habilitar logs en desarrollo
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data)
}
```

---

## 🔄 Flujo de Trabajo

### Git Flow
```bash
# Feature branch
git checkout -b feature/nueva-funcionalidad

# Commit con mensaje descriptivo
git commit -m "feat: agregar notificaciones push"

# Push y PR
git push origin feature/nueva-funcionalidad
```

### Convenciones de Código
- **Componentes**: PascalCase (`SearchBar.tsx`)
- **Hooks**: camelCase con prefijo `use` (`useLocation`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Interfaces**: PascalCase con prefijo `I` (`IUser`)

---

## 📚 Recursos Adicionales

### Documentación
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Leaflet](https://react-leaflet.js.org/)
- [TypeScript](https://www.typescriptlang.org/docs/)

### Herramientas
- [Figma Design System](https://figma.com)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)
- [Vercel Analytics](https://vercel.com/analytics)

---

## 🤝 Contribución

### Antes de Contribuir
1. Leer este documento completo
2. Revisar el código existente
3. Crear issue para discutir cambios grandes
4. Seguir las convenciones establecidas

### Proceso de Review
1. **Código**: Revisión de lógica y estructura
2. **Diseño**: Consistencia con sistema de diseño
3. **Performance**: Impacto en métricas
4. **Testing**: Cobertura de tests

---

*Esta guía se actualiza con cada cambio significativo en el proyecto.*
