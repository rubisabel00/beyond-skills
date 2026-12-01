
# Beyond Skills XR — Technical Debt

## TD-001: THREE.Clock deprecation

### Estado
Pendiente de resolución en dependencias.

### Prioridad
Baja.

### Dependencias involucradas

- three: 0.187.0
- @react-three/fiber: 9.8.2

### Descripción

Three.js declaró obsoleto THREE.Clock
a partir de la versión r183.

React Three Fiber 9 utiliza esta clase
internamente durante la inicialización
del entorno de renderizado.

### Impacto observado

- Advertencia en la consola del navegador.
- No se han identificado fallos asociados
  durante las pruebas realizadas.

### Decisión técnica

Conservar las versiones actuales para
mantener la estabilidad del proyecto.

### Acciones futuras

- Evaluar versiones compatibles de R3F.
- Revisar la migración hacia nuevos
  mecanismos de temporización.
- Validar shaders, partículas y Bloom.
- Validar compatibilidad con WebXR.
- Ejecutar pruebas de regresión.

### Referencia

https://github.com/pmndrs/react-three-fiber/issues/3741
