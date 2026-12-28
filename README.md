# Portfolio de Facundo Gerez

Sitio personal hecho con [Astro](https://astro.build) y React, publicado en Vercel:
<https://my-portfolio-lime-pi-27.vercel.app>

## Desarrollo

```sh
npm install      # requiere Node 22.23.4 o superior
npm run dev      # http://localhost:4321
npm run build    # chequeo de tipos y build de producción
```

`overrides` en `package.json` fuerza versiones sin vulnerabilidades de cuatro dependencias internas de Astro y Vercel. Al actualizar, probá sacarlo: si `npm audit` sigue en 0, ya no hace falta.

TypeScript queda en la versión 6 hasta que `@astrojs/check` admita la 7.

## Dónde se edita cada cosa

| Qué | Archivo |
| :-- | :-- |
| Textos, links, stack, experiencia laboral y CV | `src/data/profile.ts` |
| Botones y títulos de sección en ambos idiomas | `src/i18n.ts` |
| Título, descripción, destacados y repos ocultos | `src/data/projects.ts` |
| Colores y estilos compartidos | `src/styles/global.css` |
| Dominio del sitio | `astro.config.mjs` |

## Animaciones y accesibilidad

- Las animaciones (entrada escalonada con `.enter` y `--i`, aparición al scrollear con `.reveal`, cambio de página y filtros de proyectos) están en `src/styles/global.css` y se apagan solas si el sistema pide reducir el movimiento.
- `.reveal` usa `animation-timeline: view()`: en navegadores que no lo soportan, el contenido se ve igual, sin animación.
- Los links que abren otra pestaña llevan la flecha ↗ y un aviso para lectores de pantalla (`newTab` en `src/i18n.ts`).

## Idiomas

El español está en `/` y el inglés en `/en`. Las dos versiones usan las mismas vistas (`src/views/`), y cada texto se escribe con `es` y `en`.

## Cómo se conecta con GitHub

1. En el build, `src/lib/buildProjects.ts` pide los repositorios públicos y genera el HTML con ellos.
2. Al abrir `/projects`, el navegador vuelve a consultar la API y actualiza las tarjetas, así un repo nuevo aparece sin volver a publicar. La home se actualiza en cada deploy.
3. Si GitHub no responde, el sitio usa los datos del build o, si falló el build, la lista de `src/data/projects.ts`.

`GITHUB_TOKEN` es opcional (ver `.env.example`). Solo se usa en el build, para evitar el límite de 60 consultas por hora.
