# Toner Abrica — notas para Claude

Sitio B2B (catálogo corporativo) de tóner, impresoras, plotters, consumibles, papelería y hardware en Guadalajara. Dueño: Jose Luis Abrica. En vivo en https://toner-abrica.vercel.app.

Stack: Next.js 14.2.5 (App Router) + React 18 + TypeScript + Tailwind 3.4 (no 4) + librería `motion`.

- Correr: `npm install && npm run dev`.
- Desplegar: `git push origin main`. Vercel despliega solo; no hace falta `vercel --prod`.
- Los textos del sitio van en español **sin acentos** (convención del proyecto).

## Decisiones del dueño (no cambiar sin preguntar)

- **Las animaciones se ven siempre, aunque el sistema del visitante pida "reducir movimiento".** Está forzado con `<MotionConfig reducedMotion="never">` en `app/layout.tsx`. No agregues `useReducedMotion()` ni un bloque CSS `prefers-reduced-motion`.
- **Quiere movimiento notorio y continuo**, no solo al hacer scroll o hover. Dos veces dijo "la veo igual" cuando el movimiento dependía de una interacción. Ejemplos ambientales actuales: globo del logo flotando, zoom lento del hero, blobs a la deriva.
- **Cookies / legal**: banner Aceptar todas / Rechazar / Configurar (`components/CookieConsent.tsx`, `lib/cookie-consent.ts`), cookie `ta-cookie-consent` de 180 días, aviso en `/aviso-de-privacidad`. El mapa de Google (`components/LocationMap.tsx`) solo carga con consentimiento de terceros o con "Cargar mapa". Si se agrega analítica o publicidad: nueva categoría de consentimiento y actualizar el aviso.
- **Direcciones** (en `lib/site.ts`): Taller = Calle Tuerca 2175, C.P. 44490; Local = Calle Galeana 279, Zona Centro, C.P. 44100, Guadalajara.
- **Vacío a propósito** hasta que el dueño lo entregue: `whatsapp`/`email`/`phone`/`socials` en `lib/site.ts` y `products` en `lib/catalog.ts`.
- `lib/team.ts` son datos de ejemplo. Luis Abraham Abrica (segundo al mando) tiene el puesto provisional "Subdirector General"; el dueño no sabe el puesto exacto.

## Trampas técnicas

- `tailwind.config.js` arma `content` con `path.join(__dirname, …)`. Con rutas relativas, Tailwind las resuelve contra el directorio desde donde arrancó el servidor y no encuentra nada.
- `overflow-x: hidden` va solo en `html`. En `body` rompe el header `sticky`.
- Los botones con pastilla deslizante (`layoutId`) necesitan `relative isolate`, o el texto queda invisible.
- `Hero` y `CTASection` usan `useScroll({ target })`: fijan `y: 0` hasta montar para evitar un error de hidratación. No lo quites.
- Mapa de México: `public/mexico.png` está recortado a 693×500 y con fondo transparente. Las coordenadas de las ciudades en `components/MexicoShipping.tsx` se calcularon con lat/long reales para ese tamaño; si cambias la imagen hay que recalcularlas.

## Pendiente conocido

- `npm audit` marca avisos en `next` 14.2.5; hay parche menor 14.2.35 sin aplicar.
- Llenar contacto, redes y catálogo cuando el dueño los tenga.
