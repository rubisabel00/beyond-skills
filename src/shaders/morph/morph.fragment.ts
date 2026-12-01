
export const morphFragmentShader = `

  varying float vAlpha;
  varying float vSeed;

  void main() {

    if(vAlpha <= 0.001) {
      discard;
    }

    float distanceToCenter =
      length(gl_PointCoord - vec2(0.5));

    // Partícula circular
    float circle =
      1.0 - smoothstep(
        0.32,
        0.5,
        distanceToCenter
      );

    // Núcleo luminoso
    float core =
      1.0 - smoothstep(
        0.0,
        0.18,
        distanceToCenter
      );

    // Halo exterior
    float halo =
      1.0 - smoothstep(
        0.12,
        0.5,
        distanceToCenter
      );

    vec3 green =
      vec3(0.08, 0.62, 0.28);

    vec3 cyan =
      vec3(0.03, 0.65, 0.78);

    vec3 mint =
      vec3(0.30, 0.90, 0.66);

    vec3 baseColor = mix(
      green,
      cyan,
      vSeed
    );

    baseColor = mix(
      baseColor,
      mint,
      halo * 0.30
    );

    vec3 finalColor = mix(
      baseColor,
      vec3(1.0),
      core * 0.55
    );

    float alpha =
      circle *
      vAlpha *
      (0.55 + halo * 0.45);

    gl_FragColor = vec4(
      finalColor,
      alpha
    );

    #include <colorspace_fragment>
  }
`;
