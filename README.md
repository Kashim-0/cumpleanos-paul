# Feliz cumpleaños, Paul 🎂

Web de regalo: noche con luciérnagas → sobre y carta → video → galaxia 3D de 10 recuerdos → ficha de jugador.

## Ponerla en marcha
Necesitas Node.js 20 o superior (https://nodejs.org).

```bash
npm install
npm run dev        # abre http://localhost:3000
```

## Personalizarla (antes de enviarla)
| Qué | Dónde |
|---|---|
| Carta (es un borrador; luego pon `esBorrador: false`) | `src/data/letterContent.ts` |
| Los 10 recuerdos: título, fecha, anécdota | `src/data/memories.ts` |
| Estadísticas, logros y misiones | `src/data/paulProfile.ts` |
| Frases principales y mensaje sorpresa | `src/data/textos.ts` |
| Fotos | copia JPG/PNG en `fotos-originales/` (ver su LEEME) y ejecuta `npm run fotos` |
| Video | `public/assets/video/quiza-acabamos-asi.mp4` |

Para comprimir el video (con ffmpeg instalado):

```bash
ffmpeg -i original.mov -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 24 -c:a aac -movflags +faststart public/assets/video/quiza-acabamos-asi.mp4
```

`npm run revisar` muestra todo lo que aún falta.

## Publicarla en Vercel
1. Sube la carpeta a un repositorio **privado** de GitHub.
2. En https://vercel.com → *Add New Project* → importa el repositorio → *Deploy*.
3. Ábrela en un celular real (idealmente desde WhatsApp) antes de enviarla.

El enlace `.vercel.app` no aparece en buscadores, pero **quien tenga el enlace puede verla**.

## Cómo está organizada
- `src/state/useAppNavigation.ts`: máquina de estados sincronizada con el botón "Atrás".
- `src/components/modules/{intro,letter,galaxy,rpg}`: un módulo por escena.
- `src/data`: todo el contenido editable.

## Accesibilidad y rendimiento
- Con "reducir movimiento" o sin WebGL2, la galaxia pasa a un carrusel 2D.
- Teclado: Tab, Enter, Escape y flechas entre recuerdos.
- En celular se usan menos partículas y no se aplica el efecto Bloom.
- El sonido ambiente empieza apagado.
