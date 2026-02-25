# 🍽️ Ay! la Gladis - Landing Page

Landing page moderna y animada para el restaurante **Antojitos Ay! la Gladis**, especializado en comida tradicional de la selva peruana.

## ✨ Características

### 🎨 Diseño y UX
- **Diseño Responsive**: Optimizado para móviles, tablets y desktop
- **Animaciones GSAP**: Transiciones fluidas y animaciones scroll-triggered
- **Modo Oscuro/Claro**: Toggle de tema con persistencia en localStorage
- **Multiidioma**: Soporte para Español e Inglés (i18n)
- **UI Moderna**: Componentes con Shadcn/ui y Radix UI

### 📱 Funcionalidades
- **Navegación Intuitiva**: Menú sticky con smooth scroll
- **Secciones Principales**:
  - 🏠 Hero con imágenes flotantes
  - 📖 Sobre Nosotros (About)
  - 🍴 Menú de Platos
  - 🍹 Bebidas Tradicionales
  - 🖼️ Galería de Fotos
  - 🎉 Promociones Especiales
  - 📍 Ubicación con Mapa
  - 📧 Formulario de Contacto
- **WhatsApp Integration**: Botón flotante para contacto directo
- **Sistema de Calificaciones**: Rating visual para cada platillo

## 🛠️ Tecnologías

### Frontend
- **React 19.2.0** - Framework UI
- **TypeScript** - Type safety
- **Vite 7.2.4** - Build tool & dev server
- **Tailwind CSS 3.4.19** - Utility-first CSS

### Animaciones
- **GSAP 3.14.2** - Animaciones profesionales
- **ScrollTrigger** - Animaciones basadas en scroll

### UI Components
- **Shadcn/ui** - 40+ componentes pre-construidos
- **Radix UI** - Componentes accesibles
- **Lucide React** - Iconos

### Herramientas
- **ESLint** - Linting
- **PostCSS** - CSS processing
- **Autoprefixer** - Vendor prefixes

## 📁 Estructura del Proyecto

```
app/
├── public/
│   └── assets/              # Imágenes y recursos estáticos
│       ├── juane.jpg
│       ├── tacacho.jpg
│       └── ...
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navigation.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── LanguageToggle.tsx
│   │   ├── WhatsAppButton.tsx
│   │   └── ui/             # Componentes Shadcn/ui
│   ├── sections/           # Secciones de la página
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Menu.tsx
│   │   ├── Drinks.tsx
│   │   ├── Gallery.tsx
│   │   ├── Promotions.tsx
│   │   ├── Location.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── contexts/           # React Contexts
│   │   ├── ThemeContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/               # Datos estáticos
│   │   ├── menuItems.ts
│   │   ├── drinkItems.ts
│   │   └── restaurantInfo.ts
│   ├── types/              # TypeScript types
│   │   ├── menu.types.ts
│   │   ├── drinks.types.ts
│   │   └── common.types.ts
│   ├── constants/          # Constantes y traducciones
│   │   └── translations.ts
│   ├── hooks/              # Custom hooks
│   │   └── use-mobile.ts
│   ├── lib/                # Utilidades
│   │   └── utils.ts
│   ├── App.tsx             # Componente raíz
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 20.x o superior
- npm, yarn o pnpm

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>

# Navegar al directorio
cd app

# Instalar dependencias
npm install
# o
yarn install
# o
pnpm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# El sitio estará disponible en http://localhost:5173
```

### Producción

```bash
# Construir para producción
npm run build

# Vista previa de build
npm run preview
```

### Linting

```bash
# Ejecutar linter
npm run lint
```

## 🌍 Sistema de Idiomas

El sitio soporta Español e Inglés. Las traducciones están en:
```
src/constants/translations.ts
```

Para agregar un nuevo idioma:
1. Agregar el idioma a `types/common.types.ts`
2. Agregar traducciones en `constants/translations.ts`
3. Actualizar el `LanguageToggle` component

## 🎨 Personalización de Tema

Los colores del tema se configuran en:
- `src/index.css` - Variables CSS
- `tailwind.config.js` - Configuración de Tailwind

### Modo Oscuro
El tema oscuro se activa automáticamente según las preferencias del sistema o manualmente con el botón de tema.

## 📦 Componentes Shadcn/ui Incluidos

accordion, alert-dialog, alert, aspect-ratio, avatar, badge, breadcrumb,
button-group, button, calendar, card, carousel, chart, checkbox, collapsible,
command, context-menu, dialog, drawer, dropdown-menu, empty, field, form,
hover-card, input-group, input-otp, input, item, kbd, label, menubar,
navigation-menu, pagination, popover, progress, radio-group, resizable,
scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner,
spinner, switch, table, tabs, textarea, toggle-group, toggle, tooltip

## 📱 Contacto y Redes Sociales

- **WhatsApp**: Integración para pedidos directos
- **Ubicación**: Mapa interactivo con Google Maps
- **Formulario**: Contacto directo desde el sitio

## 🔧 Configuración

### Información del Restaurante
Actualiza los datos en `src/data/restaurantInfo.ts`:
- Teléfono
- Email
- WhatsApp
- Dirección
- Horarios
- Coordenadas del mapa

### Menú y Bebidas
Modifica los items en:
- `src/data/menuItems.ts`
- `src/data/drinkItems.ts`

### Promociones
Gestiona las ofertas en:
- `src/data/restaurantInfo.ts` (array `promotions`)

## 🎯 Optimizaciones

- ✅ Lazy loading de imágenes
- ✅ Code splitting automático con Vite
- ✅ Animaciones optimizadas con GSAP
- ✅ CSS optimizado con Tailwind
- ✅ TypeScript para type safety
- ✅ Responsive design mobile-first

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

## 👨‍💻 Desarrollo

Desarrollado con ❤️ para **Ay! la Gladis**

---

**Versión**: 1.0.0  
**Última actualización**: Febrero 2026
# aylagladis-landing
