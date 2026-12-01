
# Scene Transition — Cinematic Scrollytelling

## Objetivo

Conectar cinematográficamente la escena Hero
con la escena del potencial humano mediante
animaciones controladas por el scroll.

## Historia de usuario

Como visitante de Beyond Skills XR,
quiero experimentar una transición visual fluida
entre las escenas, para percibir una narrativa
inmersiva y continua.

## Requisitos funcionales

- RF01: Fijar temporalmente el Hero.
- RF02: Controlar la animación mediante scroll.
- RF03: Desvanecer progresivamente los textos.
- RF04: Acercar visualmente el personaje.
- RF05: Expandir las ondas de energía.
- RF06: Realizar una transición luminosa.
- RF07: Reproducir la transición en sentido inverso.
- RF08: Permitir navegación directa desde el menú.

## Requisitos no funcionales

- Mantener la identidad visual Light Mode.
- Evitar destellos intensos.
- Mantener la navegación accesible.
- Respetar prefers-reduced-motion.
- Desactivar el Pin en dispositivos móviles.
- Evitar conflictos con Mouse Parallax.
- Limpiar las animaciones al desmontar componentes.

## Tecnologías

- GSAP
- ScrollTrigger
- React
- TypeScript
- Three.js

## Criterios de aceptación

- El Hero permanece fijo durante la transición.
- El scroll controla el avance de la animación.
- El personaje aumenta progresivamente de tamaño.
- Los textos desaparecen suavemente.
- La transición funciona en sentido inverso.
- El menú permanece visible.
- No existen errores de TypeScript o ESLint.
- La compilación de producción es exitosa.

## Alcance posterior

- Dissolve Shader.
- Transformación del personaje en partículas.
- Revelación del cerebro holográfico.
