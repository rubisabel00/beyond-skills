
import {
  dissolveNoiseGLSL,
} from "../dissolve/dissolve.noise";

export const morphVertexShader = `

  uniform float uProgress;
  uniform float uEdgeWidth;
  uniform float uPixelRatio;
  uniform float uSpread;

  attribute float aSeed;
  attribute float aSize;

  varying float vAlpha;
  varying float vSeed;

  ${dissolveNoiseGLSL}

  void main() {

    vSeed = aSeed;

    // Recuperar las coordenadas UV
    // desde la posición normalizada
    vec2 sourceUV =
      position.xy + vec2(0.5);

    // Obtener el mismo patrón
    // utilizado en el Dissolve Shader
    float pattern =
      getDissolvePattern(sourceUV);

    // Momento en que el píxel desaparece
    float emissionTime = clamp(
      (pattern + uEdgeWidth) /
      (1.0 + uEdgeWidth),
      0.0,
      1.0
    );

    // Tiempo transcurrido desde la emisión
    float age = max(
      uProgress - emissionTime,
      0.0
    );

    float life = clamp(
      age / 0.82,
      0.0,
      1.0
    );

    // Activar solo partículas
    // correspondientes a zonas disueltas
    float activation = smoothstep(
      0.0,
      0.02,
      age
    );

    vec3 pos = position;

    float angle =
      aSeed * 6.2831853;

    float distance =
      pow(life, 1.4) * uSpread;

    // Desplazamiento orgánico
    pos.x +=
      cos(angle + life * 3.0) *
      distance * 0.35;

    pos.y +=
        life * (0.08 + aSeed * 0.15);

    pos.x +=
        life * 0.08;

    pos.z +=
      sin(angle) *
      distance * 0.40;

    // Movimiento ondulatorio
    pos.x +=
      sin(life * 8.0 + aSeed * 12.0) *
      life * 0.045;

    pos.y +=
      cos(life * 6.0 + aSeed * 10.0) *
      life * 0.035;

    vec4 mvPosition =
      modelViewMatrix *
      vec4(pos, 1.0);

    gl_Position =
      projectionMatrix *
      mvPosition;

    gl_PointSize = clamp(
      aSize *
      uPixelRatio *
      (1.0 + life * 0.5),
      1.0,
      18.0
    );

    // Aparición y desaparición suave
    float fade =
      1.0 - smoothstep(
        0.82,
        1.0,
        life
      );

    vAlpha =
      activation *
      fade *
      (0.75 + aSeed * 0.55);
  }
`;
