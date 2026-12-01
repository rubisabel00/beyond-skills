
# Particle Morphing — Beyond Skills XR

## Objetivo

Transformar la silueta del personaje humano
en partículas luminosas mediante un sistema
de renderizado controlado por GPU.

## Historia de usuario

Como visitante de Beyond Skills XR,
quiero observar cómo el personaje se transforma
en energía, para experimentar una transición
cinematográfica hacia el potencial humano.

## Requisitos funcionales

- RF01: Extraer píxeles visibles de hero-character.webp.
- RF02: Generar inicialmente 8000 partículas.
- RF03: Conservar las proporciones del personaje.
- RF04: Sincronizar partículas y Dissolve Shader.
- RF05: Desplazar las partículas progresivamente.
- RF06: Aplicar colores verde, menta y turquesa.
- RF07: Reconstruir las partículas al invertir el scroll.

## Requisitos no funcionales

- Reutilizar el Canvas de disolución.
- Evitar renderizados innecesarios de React.
- Utilizar BufferGeometry y Float32Array.
- Respetar la identidad visual Light Mode.
- Evitar destellos intensos.
- Respetar la preferencia de movimiento reducido.
- Mantener el código modular y reutilizable.

## Criterios de aceptación

- Las partículas no aparecen en el Hero inicial.
- Las partículas nacen desde la silueta.
- La emisión coincide con la disolución.
- El desplazamiento es progresivo y reversible.
- No existen errores de GLSL.
- TypeScript y ESLint finalizan correctamente.
- La compilación de producción es exitosa.

## Alcance posterior

- Transformar las partículas en un cerebro.
- Integrar un modelo tridimensional GLB.
- Revelar cinematográficamente la escena 02.
