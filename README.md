# Alexis Mendoza — Portfolio

Portafolio profesional bilingüe (**ES / EN**) con estética editorial clara, animaciones ligadas al scroll con **GSAP + ScrollTrigger** y despliegue automático en **GitHub Pages**.

## Stack Técnico
- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** — animaciones fluidas aceleradas por GPU (*parallax*, *velocity marquee*, tarjetas de enfoque, inclinación 3D).
- **Lucide Icons** + iconos vectoriales pixel-art propios.

## Desarrollo Local
```bash
npm install
npm run dev
```

Compilación de producción y verificación de tipos:
```bash
npm run build
npm run preview
```

## Personalización Rápida
- **Fotografía de perfil:** `public/profile-portrait.jpg`
- **Proyectos:** edita el arreglo `PROJECTS` en `src/data/projects.ts` (mientras esté vacío se muestra la sección *Próximamente*).
- **CV descargable:** `public/CV_Alexis_Mendoza.pdf`

## Despliegue en GitHub Pages
Este repositorio incluye `.github/workflows/deploy.yml`:
1. Sube el proyecto a GitHub en la rama `main`.
2. Ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. Cada `push` a `main` compilará y publicará el sitio automáticamente.
