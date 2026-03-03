# 🍽️ Ay! la Gladis

<div align="center">

**Landing page para restaurante de comida selvática peruana**

[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](https://github.com/Crypt0xDev/aylagladis-landing)
[![React](https://img.shields.io/badge/React-19.2-61dafb.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7.2-646cff.svg)](https://vitejs.dev)
[![Tests](https://img.shields.io/badge/tests-7%20passing-success.svg)](docs/TESTING.md)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Crypt0xDev/aylagladis-landing)

</div>

---

## Stack

```
React 19.2 + TypeScript 5.x + Vite 7.2
Tailwind CSS 3.4 + Shadcn/ui + Radix UI
GSAP 3.14 + ScrollTrigger
```

## Features

- 🎨 Diseño responsivo mobile-first
- 🌙 Tema claro/oscuro con persistencia
- 🌍 i18n (ES/EN)
- ⚡ Optimizado para performance
- 💬 Integración WhatsApp directa
- ♿ Accesibilidad WCAG AA

## Quick Start

```bash
# Clonar
git clone https://github.com/Crypt0xDev/aylagladis-landing.git
cd aylagladis-landing/app

# Instalar
npm install

# Desarrollo
npm run dev

# Build
npm run build

# Testing
npm run test          # Watch mode
npm run test:run      # Single run
npm run test:coverage # Con cobertura
```

## Testing

Suite completa con **Vitest** + **Testing Library**:

- ✅ 7 tests implementados (100% passing)
- ✅ Configuración lista (jsdom, coverage)
- ✅ Ejemplos: componentes UI + custom hooks
- ✅ Mocks: localStorage, matchMedia

Ver [docs/TESTING.md](docs/TESTING.md) para guía completa.

## Configuración

**Datos del negocio:** `src/data/restaurantInfo.ts`  
**Menú y bebidas:** `src/data/menuItems.ts` | `src/data/drinkItems.ts`  
**Traducciones:** `src/constants/translations.ts`  
**Tema:** `src/index.css` | `tailwind.config.js`

## Estructura

```
src/
├── components/      # Componentes reutilizables + UI
├── sections/        # Secciones de la landing
├── contexts/        # Context providers (Theme, Language)
├── data/            # Configuración y datos estáticos
├── types/           # TypeScript interfaces
├── constants/       # Traducciones y constantes
└── lib/             # Utilidades
```

## Deploy

**Vercel** (recomendado)

```bash
npm i -g vercel && vercel
```

**Netlify**

```bash
npm run build
# Arrastra carpeta dist/ al dashboard
```

**GitHub Pages**

```bash
npm i -D gh-pages
# Edita vite.config.ts: base: '/repo-name/'
npm run build && npx gh-pages -d dist
```

## Performance

Lighthouse scores (producción):

- Performance: 95-100
- Accessibility: 95-100
- Best Practices: 95-100
- SEO: 90-100

## License

MIT © 2026 [Ay! la Gladis](https://github.com/Crypt0xDev/aylagladis-landing)

## Contacto

- **GitHub**: [@Crypt0xDev](https://github.com/Crypt0xDev)
- **Repo**: [aylagladis-landing](https://github.com/Crypt0xDev/aylagladis-landing)
- **WhatsApp**: +51 920 125 552
- **Email**: contacto@aylagladis.com

---

<div align="center">

**v1.0.0** · Tarapoto, San Martín, Perú 🇵🇪

</div>
