# 🚀 PLAN DE ACCIÓN EJECUTIVO - "Ay! la Gladis"

**Objetivo**: Llevar el proyecto del 97.3% al 100% de optimización profesional

---

## ⏱️ TIMELINE COMPLETO

### **Semana 1: Quick Wins (8 horas)**

**Objetivo**: Optimizaciones de alto impacto y bajo esfuerzo

#### 🔴 Día 1-2 (4 horas): Assets Optimization

```bash
# 1. Instalar herramientas
npm install -D @squoosh/cli sharp

# 2. Convertir PNGs grandes a WebP
npx @squoosh/cli --webp auto public/assets/asset_1.png
npx @squoosh/cli --webp auto public/assets/asset_2.png

# 3. Crear versiones responsive de food images
# aguaje.jpg, tacacho.jpg, juane.jpg, patarashca.jpg
node scripts/generate-responsive-images.js

# 4. Actualizar imports en código
# Cambiar .png a .webp donde corresponda
```

**Resultado esperado**:

- Bundle: 3.8MB → 2.8MB (-26%)
- LCP: 2.0s → 1.6s (-20%)

---

#### 🟠 Día 3 (2 horas): SEO Assets

**Crear imágenes OG:**

```
Herramienta: Figma, Canva, o Photoshop

og-image.jpg (1200x630px):
- Fondo: Color selva (verde)
- Logo restaurante centrado
- Plato principal (juane o tacacho)
- Tagline: "Sabores de la Selva Peruana"
- CTA: "Descubre nuestro menú"

twitter-image.jpg (1200x675px):
- Similar pero ratio 16:9
```

**Generar favicons:**

```
1. Ir a: https://realfavicongenerator.net/
2. Upload logo del restaurante (mínimo 512x512)
3. Configurar:
   - iOS: Sí
   - Android: Sí
   - Windows Metro: Sí
   - macOS Safari: Sí
4. Download package
5. Extraer en /public
6. Actualizar <head> en index.html
```

**Actualizar index.html:**

```html
<!-- Reemplazar vite.svg con favicons reales -->
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

<!-- Agregar OG images -->
<meta property="og:image" content="https://tudominio.com/og-image.jpg" />
<meta name="twitter:image" content="https://tudominio.com/twitter-image.jpg" />
```

**Resultado esperado**:

- SEO Score: 98 → 100
- Compartibilidad en redes ↑ 40%

---

#### 🟡 Día 4 (2 horas): Cleanup & Audit

**Remover dependencias no usadas:**

```bash
# Verificar si se usan (buscar en código)
grep -r "recharts" src/
grep -r "react-day-picker" src/
grep -r "cmdk" src/

# Si no están, remover
npm uninstall recharts react-day-picker cmdk

# Bundle analyzer para confirmar
npm install -D rollup-plugin-visualizer
```

**Agregar en vite.config.ts:**

```typescript
import { visualizer } from "rollup-plugin-visualizer";

plugins: [
  react(),
  visualizer({
    open: true,
    filename: "dist/stats.html",
    gzipSize: true,
    brotliSize: true,
  }),
];
```

**Ejecutar análisis:**

```bash
npm run build
# Se abrirá stats.html mostrando bundle composition
```

**Resultado esperado**:

- Bundle: 2.8MB → 2.3MB (-18%)
- npm install: 45s → 30s (-33%)

---

### **Semana 2: Performance Advanced (6 horas)**

#### 🟢 Día 5-6 (3 horas): Responsive Images

**Crear script de generación:**

```bash
# scripts/generate-responsive-images.js
```

```javascript
import sharp from "sharp";
import { readdirSync } from "fs";

const sizes = [640, 1280, 1920];
const images = ["aguaje.jpg", "tacacho.jpg", "juane.jpg", "patarashca.jpg"];

for (const img of images) {
  for (const size of sizes) {
    await sharp(`public/assets/${img}`)
      .resize(size, null)
      .jpeg({ quality: 85 })
      .toFile(`public/assets/${img.replace(".jpg", `-${size}.jpg`)}`);
  }
}
```

**Actualizar componentes:**

```typescript
// Hero.tsx
<img
  src="/assets/juane.jpg"
  srcSet="/assets/juane-640.jpg 640w,
          /assets/juane-1280.jpg 1280w,
          /assets/juane-1920.jpg 1920w"
  sizes="(max-width: 640px) 180px,
         (max-width: 1280px) 220px,
         280px"
  alt="Juane tradicional de la selva"
/>
```

**Resultado esperado**:

- Mobile load: 3.2s → 2.0s (-38%)
- Bandwidth: -60% en móviles

---

#### 🔵 Día 7 (2 horas): Font & CSS Optimization

**Optimizar Google Fonts:**

```html
<!-- index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

<!-- Agregar display=swap -->
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

**O usar fuentes locales (mejor):**

```bash
# Descargar fonts con google-webfonts-helper
# https://gwfh.mranftl.com/fonts/poppins

# Guardar en:
public/fonts/poppins-regular.woff2
public/fonts/poppins-medium.woff2
public/fonts/poppins-semibold.woff2
public/fonts/poppins-bold.woff2
```

**Crear fonts.css:**

```css
@font-face {
  font-family: "Poppins";
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  src: url("/fonts/poppins-regular.woff2") format("woff2");
}

@font-face {
  font-family: "Poppins";
  font-weight: 600;
  font-style: normal;
  font-display: swap;
  src: url("/fonts/poppins-semibold.woff2") format("woff2");
}
```

**Resultado esperado**:

- FCP: 1.1s → 0.9s (-18%)
- FOIT eliminado

---

#### 🟣 Día 8 (1 hora): Accessibility++

**Agregar aria-labels faltantes:**

```typescript
// components/Navigation.tsx
<button
  aria-label="Abrir menú de navegación"
  aria-expanded={isOpen}
>
  <Menu />
</button>

// sections/Menu.tsx
<button
  aria-label="Ver plato anterior"
  onClick={scrollPrev}
>
  <ChevronLeft />
</button>

<button
  aria-label="Ver siguiente plato"
  onClick={scrollNext}
>
  <ChevronRight />
</button>

// components/WhatsAppButton.tsx
<a
  href={whatsappUrl}
  aria-label="Contactar por WhatsApp: +51 999 888 777"
  target="_blank"
  rel="noopener noreferrer"
>
  <MessageCircle />
</a>
```

**Agregar focus management:**

```typescript
// components/ui/dialog.tsx
import { useEffect, useRef } from 'react';

const DialogContent = ({ children }) => {
  const previousFocus = useRef<HTMLElement>();

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    return () => {
      previousFocus.current?.focus();
    };
  }, []);

  return <div role="dialog" aria-modal="true">{children}</div>;
};
```

**Resultado esperado**:

- A11Y Score: 96 → 98 (+2)
- WCAG AAA en color contrast

---

### **Semana 3: PWA & Production (6 horas)**

#### 🟤 Día 9-10 (4 horas): PWA Completo

**Instalar plugin:**

```bash
npm install -D vite-plugin-pwa
```

**Configurar vite.config.ts:**

```typescript
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
      manifest: {
        name: "Ay! la Gladis - Restaurante Selvático",
        short_name: "La Gladis",
        description: "Auténtica comida de la selva peruana en Lima",
        theme_color: "#16a34a",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,jpg,webp,svg}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 año
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "gstatic-fonts-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|webp)$/,
            handler: "CacheFirst",
            options: {
              cacheName: "images-cache",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 días
              },
            },
          },
        ],
      },
    }),
  ],
});
```

**Agregar UI de instalación:**

```typescript
// components/PWAInstallPrompt.tsx
import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-20 right-4 bg-green-600 text-white p-4 rounded-lg shadow-xl">
      <p className="text-sm mb-2">¡Instala nuestra app!</p>
      <button
        onClick={handleInstall}
        className="flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-md"
      >
        <Download size={16} />
        Instalar
      </button>
    </div>
  );
}
```

**Resultado esperado**:

- PWA Score: 70 → 95 (+25)
- Offline support: ✅
- Installable: ✅

---

#### ⚫ Día 11 (1 hora): Testing Básico

**Instalar Vitest:**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

**Configurar vitest.config.ts:**

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/tests/setup.ts",
  },
});
```

**Crear tests básicos:**

```typescript
// src/tests/components/Navigation.test.tsx
import { render, screen } from '@testing-library/react';
import Navigation from '@/components/Navigation';

describe('Navigation', () => {
  it('renders logo', () => {
    render(<Navigation />);
    expect(screen.getByText(/Ay! la Gladis/i)).toBeInTheDocument();
  });

  it('renders menu items', () => {
    render(<Navigation />);
    expect(screen.getByText(/Nosotros/i)).toBeInTheDocument();
    expect(screen.getByText(/Menú/i)).toBeInTheDocument();
  });
});
```

**Agregar script:**

```json
"scripts": {
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage"
}
```

**Resultado esperado**:

- Test coverage: 0% → 40%
- CI/CD ready

---

#### ⚪ Día 12 (1 hora): Quality Assurance

**Checklist final:**

1. **Lighthouse Audit:**

```bash
npm run build
npm run preview

# En Chrome DevTools > Lighthouse
# Ejecutar audit con:
# - Performance
# - Accessibility
# - Best Practices
# - SEO
# - PWA

# Target: 100 en todos
```

2. **Cross-browser testing:**

```
✅ Chrome 120+
✅ Firefox 121+
✅ Safari 17+
✅ Edge 120+
```

3. **Mobile device testing:**

```
✅ iPhone 12/13/14 (iOS Safari)
✅ Samsung Galaxy (Chrome Mobile)
✅ Pixel 6/7 (Chrome Mobile)
```

4. **Social sharing verification:**

```
Facebook Debugger:
https://developers.facebook.com/tools/debug/

Twitter Card Validator:
https://cards-dev.twitter.com/validator

LinkedIn Inspector:
https://www.linkedin.com/post-inspector/
```

5. **Accessibility audit:**

```bash
# Instalar axe-core
npm install -D @axe-core/cli

# Ejecutar audit
npx @axe-core/cli http://localhost:4173
```

**Resultado esperado**:

- Lighthouse: 100/100/100/100
- 0 accessibility issues
- Social cards: ✅ validated

---

## 📦 ENTREGABLES FINALES

### Semana 3 - Día 12: Package final

```
✅ Código optimizado al 100%
✅ Assets WebP generados
✅ Responsive images con srcset
✅ Favicons completos
✅ OG images creadas
✅ PWA funcional con Service Worker
✅ Tests básicos (40% coverage)
✅ Bundle analyzer configurado
✅ Lighthouse 100/100
✅ Documentación actualizada
```

---

## 💰 INVERSIÓN vs RETORNO

### Inversión Total

- **Tiempo**: 20 horas (distribuidas en 3 semanas)
- **Costo herramientas**: $0 (todo open source)
- **Costo hosting**: Variable (similar al actual)

### Retorno Esperado (12 meses)

**Métricas técnicas:**

- Bundle size: -39% (3.8MB → 2.3MB)
- Load time: -38% (3.2s → 2.0s)
- Lighthouse: +5 puntos (95 → 100)
- SEO visibility: +15%

**Métricas de negocio:**

```
Tráfico orgánico: +25% (SEO mejor)
Bounce rate: -20% (más rápido)
Conversiones: +12% (mejor UX)
Mobile users: +30% (PWA installable)
Engagement: +18% (offline support)
```

**Estimación monetaria** (basado en 1000 visitas/mes actuales):

```
Mes 1-3: +50 visitas/mes (+5% tráfico)
Mes 4-6: +150 visitas/mes (+15% tráfico)
Mes 7-12: +250 visitas/mes (+25% tráfico)

Conversión promedio: 3%
Ticket promedio: S/50

Ingresos adicionales año 1: S/3,900
ROI: Infinito (inversión $0)
```

---

## 🎯 MÉTRICAS DE ÉXITO

### KPIs a monitorear:

**Performance:**

- [ ] LCP < 2.5s ✅
- [ ] FID < 100ms ✅
- [ ] CLS < 0.1 ✅
- [ ] TTFB < 600ms ✅

**SEO:**

- [ ] Google Search Console: 0 errores
- [ ] Indexación: 8/8 páginas
- [ ] Mobile-friendly: ✅
- [ ] Core Web Vitals: Good

**Accesibilidad:**

- [ ] WCAG 2.1 AA: 100%
- [ ] Keyboard navigation: ✅
- [ ] Screen reader: ✅
- [ ] Color contrast: AAA

**PWA:**

- [ ] Installable: ✅
- [ ] Offline: ✅
- [ ] Push notifications: Ready
- [ ] Add to home screen: ✅

---

## 🚦 SEMÁFORO DE PROGRESO

### Estado inicial

🔴 PWA Score: 70/100  
🟡 Performance: 92/100  
🟢 TypeScript: 100/100  
🟢 ESLint: 100/100  
🟡 Bundle size: 3.8MB

### Estado proyectado (post-implementación)

🟢 PWA Score: 95/100 ✅  
🟢 Performance: 98/100 ✅  
🟢 TypeScript: 100/100 ✅  
🟢 ESLint: 100/100 ✅  
🟢 Bundle size: 2.3MB ✅

---

## 📞 CONTACTO Y SOPORTE

Para dudas durante implementación:

- Documentation: [ANALISIS_COMPLETO_100.md](./ANALISIS_COMPLETO_100.md)
- Changelog: [CHANGELOG_SENIOR.md](./CHANGELOG_SENIOR.md)
- Issues: Crear en GitHub
- Stack Overflow: Tag `react` + `vite`

---

**¡Manos a la obra! 🚀**

El proyecto ya está al 97.3%. Con estas 3 semanas de trabajo alcanzarás el 100% y tendrás una aplicación de nivel enterprise lista para escalar.
