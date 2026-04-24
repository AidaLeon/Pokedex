# 🎮 Pokédex - PokeAPI

Aplicación web interactiva que muestra información de Pokémon utilizando la PokeAPI. Desarrollada con React, TypeScript y Vite.

---

## 📋 Tabla de Contenidos

- [Setup del Proyecto](#-setup-del-proyecto)
- [Decisiones Técnicas](#️-decisiones-técnicas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Mejoras Futuras](#-mejoras-futuras)

---

## 🚀 Setup del Proyecto

### Requisitos Previos

- **Node.js** versión 18 o superior
- **npm** (incluido con Node.js)

### Instalación

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/AidaLeonVila/Pokedex_PokeAPI.git
   cd Ejercicio-1
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador** en la URL que aparece en la consola (generalmente `http://localhost:5173`)

### 📦 Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con hot-reload |
| `npm run build` | Compila el proyecto para producción |
| `npm run preview` | Previsualiza la build de producción localmente |
| `npm run test` | Ejecuta los tests unitarios |
| `npm run test:ui` | Ejecuta los tests con interfaz visual |
| `npm run test:coverage` | Genera reporte de cobertura de tests |

---

## 🛠️ Decisiones Técnicas

### ⚛️ React como Framework

- **Componentización**: Facilita la creación de componentes reutilizables (PokemonCard, PokemonModal)
- **Ecosistema maduro**: Gran cantidad de librerías y herramientas disponibles
- **Comunidad activa**: Amplio soporte y documentación
- **Hooks**: Gestión de estado y efectos de forma clara y concisa

### ⚡ Vite como Build Tool

- **Velocidad**: Hot Module Replacement (HMR) extremadamente rápido
- **Configuración mínima**: Funciona out-of-the-box
- **Optimización**: Build optimizado para producción
- **ESM nativo**: Aprovecha los módulos ES nativos del navegador

### 📘 TypeScript

- **Type Safety**: Detecta errores en tiempo de desarrollo
- **Autocompletado**: Mejor experiencia de desarrollo con IntelliSense
- **Documentación implícita**: Los tipos documentan el código
- **Refactoring seguro**: Cambios más confiables en el código

### 🌐 Axios para HTTP

- **API intuitiva**: Más simple que fetch nativo
- **Interceptores**: Facilita manejo centralizado de errores
- **Transformación automática**: Parsea JSON automáticamente
- **Soporte amplio**: Compatible con navegadores antiguos

### 🎨 Tailwind CSS

- **Desarrollo rápido**: Utility-first CSS acelera el desarrollo
- **Consistencia**: Sistema de diseño coherente
- **Optimización**: PurgeCSS elimina estilos no utilizados
- **Responsive**: Diseño adaptable fácil de implementar

### 🧪 Testing con Vitest

- **Velocidad**: Mucho más rápido que Jest
- **Compatible con Vite**: Integración perfecta
- **Testing Library**: Enfoque en testing orientado al usuario
- **Cobertura**: Reportes detallados de code coverage

### 🏗️ Arquitectura del Proyecto

```
src/
├── components/        # Componentes reutilizables
│   ├── PokemonCard.tsx
│   ├── PokemonModal.tsx
│   └── LoadingAnimation.tsx
├── pages/            # Páginas de la aplicación
│   └── Home.tsx
├── services/         # Lógica de comunicación con APIs
│   └── api.ts
├── types/            # Definiciones de tipos TypeScript
│   └── pokemon.ts
├── utils/            # Funciones auxiliares
│   └── translations.ts
└── __tests__/        # Tests unitarios organizados
```

**Separación de responsabilidades:**
- **Components**: Presentación y UI
- **Services**: Lógica de negocio y comunicación con API
- **Types**: Contratos de datos
- **Utils**: Funciones reutilizables

### 🔌 PokeAPI v2

- **Gratuita**: No requiere autenticación
- **Completa**: Más de 1000 Pokémon con datos detallados
- **RESTful**: API bien estructurada y documentada
- **Imágenes oficiales**: Artwork de alta calidad

**Implementación:**
- Generación de IDs aleatorios para variedad
- Carga de 30 Pokémon por sesión
- Manejo de errores robusto

---

## 🎯 Estructura del Proyecto

### 📁 Directorios Principales

| Directorio | Propósito |
|------------|-----------|
| `src/components/` | Componentes React reutilizables (tarjetas, modales, animaciones) |
| `src/pages/` | Páginas principales de la aplicación |
| `src/services/` | Lógica de peticiones HTTP a PokeAPI |
| `src/types/` | Interfaces y tipos de TypeScript |
| `src/utils/` | Funciones auxiliares (traducciones, helpers) |
| `src/__tests__/` | Tests unitarios con estructura espejo del código |
| `public/` | Recursos estáticos (imágenes, favicon) |

### 🔑 Archivos Clave

- **`App.tsx`**: Componente raíz con configuración de routing
- **`api.ts`**: Funciones para consumir PokeAPI
- **`pokemon.ts`**: Tipado de datos de Pokémon
- **`vitest.config.ts`**: Configuración de tests

---

## 🚧 Mejoras Futuras

### 🔍 Funcionalidades Pendientes

- **Búsqueda avanzada**: Buscar Pokémon por nombre, número o tipo
- **Filtros**: Filtrar por tipo, generación, estadísticas
- **Sistema de favoritos**: Guardar Pokémon favoritos con localStorage
- **Comparador**: Comparar estadísticas entre dos Pokémon
- **Gráficos de estadísticas**: Visualización con Chart.js o Recharts
- **Infinite Scroll**: Carga progresiva en lugar de paginación estática
- **PWA**: Convertir en Progressive Web App instalable
- **Modo oscuro**: Toggle entre tema claro y oscuro
- **Caché inteligente**: Reducir peticiones a la API
- **Animaciones**: Transiciones más fluidas entre vistas

### 🎨 Mejoras de UX/UI

- Skeleton loaders para mejor feedback visual
- Animaciones de entrada/salida de componentes
- Sonidos característicos de Pokémon
- Efectos de hover más elaborados
- Diseño responsive optimizado para móviles

---

## 📄 Licencia

Este proyecto es de código abierto.

---

## 👤 Autor

**Aida Leon Vila**

- GitHub: [@AidaLeonVila](https://github.com/AidaLeonVila)

---
## 🎥 Video

**[Ver vídeo de demostración](https://everisgroup-my.sharepoint.com/:v:/g/personal/aleonvil_emeal_nttdata_com/IQCrszNtxLuZTr6p96TgTp7BAar4kDx8hzsrwaM7AmBmLv0?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=q6Rq0V)**
