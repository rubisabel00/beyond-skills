
# Character Dissolve Shader

## Objetivo

Transformar visualmente el personaje humano
mediante un shader de disolución controlado
por el desplazamiento del usuario.

## Requisitos funcionales

- RF01: Utilizar la imagen WebP del personaje.
- RF02: Conservar la transparencia original.
- RF03: Controlar la disolución mediante GSAP.
- RF04: Generar bordes luminosos.
- RF05: Permitir reproducir el efecto en reversa.
- RF06: Integrar la animación con ScrollTrigger.

## Requisitos no funcionales

- Conservar el diseño Light Mode.
- Evitar destellos intensos.
- Mantener la apariencia original del personaje.
- Respetar la preferencia de movimiento reducido.
- Evitar actualizaciones de estado React
  en cada fotograma.
- Conservar una alternativa HTML.

## Criterios de aceptación

- Con progreso 0, el personaje es visible.
- Con progreso 0.5, existe disolución parcial.
- Con progreso 1, el personaje desaparece.
- Al invertir el scroll, se reconstruye la imagen.
- No se presentan errores de GLSL.
- TypeScript y ESLint finalizan correctamente.
- La compilación de producción es exitosa.

## Alcance posterior

- Generación de partículas desde la silueta.
- Movimiento de partículas entre escenas.
- Reconstrucción del cerebro holográfico.
