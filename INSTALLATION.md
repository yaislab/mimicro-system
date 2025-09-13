# 🚀 Guía de Instalación - MiMicro MVP

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18.0 o superior
- **npm** 9.0 o superior (o yarn)
- **Git** para clonar el repositorio

### Verificar Instalaciones
```bash
node --version    # Debe ser v18.0+
npm --version     # Debe ser v9.0+
git --version     # Cualquier versión reciente
```

---

## 🔧 Instalación Paso a Paso

### 1. Clonar el Repositorio
```bash
# Clonar desde GitHub
git clone https://github.com/tu-usuario/mimicro-mvp.git

# O si tienes SSH configurado
git clone git@github.com:tu-usuario/mimicro-mvp.git

# Navegar al directorio
cd mimicro-mvp
```

### 2. Instalar Dependencias
```bash
# Con npm
npm install

# O con yarn
yarn install

# O con pnpm
pnpm install
```

### 3. Configurar Variables de Entorno (Opcional)
```bash
# Crear archivo de variables de entorno
cp .env.example .env.local

# Editar el archivo con tus configuraciones
nano .env.local
```

**Contenido de `.env.local`:**
```env
# API Keys (opcional para desarrollo)
NEXT_PUBLIC_MAP_API_KEY=tu_api_key_aqui

# URL de la aplicación
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Configuración de desarrollo
NODE_ENV=development
```

### 4. Ejecutar en Modo Desarrollo
```bash
# Con npm
npm run dev

# O con yarn
yarn dev

# O con pnpm
pnpm dev
```

### 5. Abrir en el Navegador
```
http://localhost:3000
```

---

## 🎯 Verificación de Instalación

### ✅ Checklist de Verificación

- [ ] **Servidor iniciado**: No hay errores en la terminal
- [ ] **Página carga**: Se ve la pantalla de inicio de MiMicro
- [ ] **Navegación funciona**: Puedes navegar entre páginas
- [ ] **Mapa se muestra**: El mapa interactivo es visible
- [ ] **Modo oscuro**: El toggle de tema funciona
- [ ] **Responsive**: Se ve bien en móvil y desktop

### 🐛 Problemas Comunes

#### Error: "Module not found"
```bash
# Solución: Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

#### Error: "Port 3000 already in use"
```bash
# Solución: Usar otro puerto
npm run dev -- -p 3001
```

#### Error: "Cannot resolve module"
```bash
# Solución: Verificar Node.js version
node --version  # Debe ser 18.0+
```

---

## 🏗️ Estructura del Proyecto

Después de la instalación, tu proyecto debería verse así:

```
mimicro-mvp/
├── 📁 app/                    # Páginas de Next.js
│   ├── 📄 globals.css        # Estilos globales
│   ├── 📄 layout.tsx         # Layout principal
│   ├── 📄 page.tsx           # Página de inicio
│   ├── 📁 routes/            # Planificación de rutas
│   ├── 📁 notifications/     # Sistema de alertas
│   └── 📁 profile/           # Perfil de usuario
├── 📁 components/            # Componentes reutilizables
│   ├── 📄 MapContainer.tsx   # Contenedor del mapa
│   ├── 📄 Map.tsx           # Componente Leaflet
│   ├── 📄 SearchBar.tsx     # Barra de búsqueda
│   ├── 📄 Navigation.tsx    # Navegación principal
│   └── ...                  # Otros componentes
├── 📁 public/               # Archivos estáticos
├── 📄 package.json         # Dependencias
├── 📄 tailwind.config.js   # Configuración Tailwind
├── 📄 tsconfig.json        # Configuración TypeScript
├── 📄 README.md           # Documentación principal
└── 📄 DEVELOPMENT_LOG.md  # Log de desarrollo
```

---

## 🚀 Scripts Disponibles

### Desarrollo
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Servidor de producción
npm run lint         # Verificar código
```

### Utilidades
```bash
npm run type-check   # Verificar tipos TypeScript
npm run clean        # Limpiar archivos de build
```

---

## 🌐 Acceso a la Aplicación

### URLs de Desarrollo
- **Local**: http://localhost:3000
- **Red local**: http://192.168.1.x:3000 (reemplaza x con tu IP)

### Páginas Disponibles
- **Inicio**: `/` - Mapa interactivo y búsqueda
- **Rutas**: `/routes` - Planificación de viajes
- **Notificaciones**: `/notifications` - Sistema de alertas
- **Perfil**: `/profile` - Configuración de usuario

---

## 🔧 Configuración Adicional

### Editor Recomendado: VS Code

**Extensiones útiles:**
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- Auto Rename Tag
- Bracket Pair Colorizer

**Configuración de VS Code (`.vscode/settings.json`):**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.includeLanguages": {
    "typescript": "typescript",
    "typescriptreact": "typescriptreact"
  }
}
```

### Configuración de Git
```bash
# Configurar usuario
git config user.name "Tu Nombre"
git config user.email "tu@email.com"

# Configurar branch principal
git branch -M main
```

---

## 📱 Testing en Dispositivos

### Móvil (Chrome DevTools)
1. Abrir Chrome DevTools (F12)
2. Click en icono de móvil
3. Seleccionar dispositivo
4. Recargar página

### Móvil Real
1. Conectar dispositivo a la misma red WiFi
2. Encontrar IP de tu computadora:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```
3. Acceder desde móvil: `http://TU_IP:3000`

---

## 🚀 Deploy a Producción

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy de producción
vercel --prod
```

### Netlify
```bash
# Build del proyecto
npm run build

# Subir carpeta 'out' a Netlify
```

---

## 🆘 Soporte

### Problemas de Instalación
1. **Verificar versiones**: Node.js 18+, npm 9+
2. **Limpiar cache**: `npm cache clean --force`
3. **Reinstalar**: Eliminar `node_modules` y `package-lock.json`

### Problemas de Desarrollo
1. **Revisar logs**: Verificar terminal para errores
2. **Verificar puerto**: Asegurar que 3000 esté libre
3. **Reiniciar servidor**: Ctrl+C y `npm run dev` nuevamente

### Contacto
- **Issues**: Crear issue en GitHub
- **Email**: soporte@mimicro.app
- **Documentación**: Ver README.md y DEVELOPMENT_GUIDE.md

---

## ✅ ¡Listo para Desarrollar!

Una vez completada la instalación, puedes:

1. **Explorar el código** en `/components` y `/app`
2. **Modificar estilos** en `tailwind.config.js`
3. **Agregar funcionalidades** siguiendo la guía de desarrollo
4. **Personalizar** colores y componentes según tus necesidades

**¡Bienvenido al desarrollo de MiMicro! 🚌✨**

---

*Esta guía se actualiza con cada versión del proyecto.*
