# VitalFem - Prototipo mínimo

Este repositorio es un prototipo **React + Vite + Tailwind** creado para la iniciativa *VitalFem* — una bebida ficticia asociada a la visibilidad del fútbol femenino.

**Qué incluye**
- Lista de partidos de ejemplo
- Jugadoras destacadas (datos estáticos de ejemplo)
- Estadios
- Selector de clubes favoritos (guardado en localStorage)
- Un QR que apunta al URL de ejemplo `https://vitalfem.vercel.app` (reemplaza luego con la URL real)

**Despliegue rápido en Vercel**
1. Descarga este `.zip`.
2. Ve a https://vercel.com/new y arrastra el `.zip` (inicia sesión con Google).
3. Vercel detectará el proyecto y lo desplegará. Copia la URL que te entregue (ej: `https://vitalfem-xxxx.vercel.app`).
4. Edita `src/App.jsx` y reemplaza el valor de `QR_TARGET` con la URL real.
5. Haz commit y vuelve a desplegar o simplemente sube una nueva versión del `.zip`.

**Comandos locales**
- `npm install`
- `npm run dev` — arranca en modo desarrollo
- `npm run build` — construye versión de producción
- `npm run preview` — previsualiza build

**Notas**
- El QR se genera mediante la API de Google Charts para códigos QR. Funciona en línea (necesita conexión).
- Cambia logos, colores y textos para ajustar la identidad de tu bebida.

