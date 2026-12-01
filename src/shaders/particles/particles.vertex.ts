export const particlesVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;

  attribute float aSize;
  attribute float aPhase;

  varying float vAlpha;

  void main() {

    vec3 pos = position;

    pos.y += sin(
      uTime * 0.4 + aPhase
    ) * 0.18;

    pos.x += cos(
      uTime * 0.25 + aPhase
    ) * 0.12;

    vec4 mvPosition =
      modelViewMatrix * vec4(pos, 1.0);

    gl_Position =
      projectionMatrix * mvPosition;

    gl_PointSize =
      clamp(
        aSize * uPixelRatio *
        (6.0 / max(1.0, -mvPosition.z)),
        1.0,
        24.0
      );

    vAlpha =
      0.55 +
      sin(uTime * 0.6 + aPhase) * 0.2;
  }
`;