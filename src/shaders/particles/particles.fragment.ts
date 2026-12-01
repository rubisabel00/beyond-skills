export const particlesFragmentShader = `
  varying float vAlpha;

  void main() {

    float distanceToCenter =
      length(gl_PointCoord - vec2(0.5));

    float core =
      1.0 - smoothstep(
        0.0, 0.14, distanceToCenter
      );

    float glow =
      1.0 - smoothstep(
        0.0, 0.5, distanceToCenter
      );

    vec3 color = mix(
      vec3(0.15, 0.82, 0.68),
      vec3(1.0),
      core
    );

    float alpha =
      (core * 0.8 + glow * 0.35)
      * vAlpha;

    gl_FragColor = vec4(
      color,
      clamp(alpha, 0.0, 1.0)
    );
  }
`;