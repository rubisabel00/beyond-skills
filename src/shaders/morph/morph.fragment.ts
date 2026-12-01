export const morphFragmentShader = `

  varying float vAlpha;
  varying float vSeed;

  void main() {

    if(vAlpha <= 0.001) {
      discard;
    }

    float d = length(
      gl_PointCoord - vec2(0.5)
    );

    // Núcleo definido
    float core = exp(
      -d * d * 28.0
    );

    // Halo más visible
    float glow = exp(
      -d * d * 8.0
    );

    // Límite suave
    float mask =
      1.0 - smoothstep(
        0.38,
        0.5,
        d
      );

    vec3 emerald =
      vec3(0.04, 0.52, 0.24);

    vec3 cyan =
      vec3(0.05, 0.74, 0.86);

    vec3 mint =
      vec3(0.48, 0.96, 0.76);

    vec3 baseColor = mix(
      emerald,
      cyan,
      vSeed
    );

    baseColor = mix(
      baseColor,
      mint,
      glow * 0.35
    );

    vec3 finalColor = mix(
      baseColor,
      vec3(1.0),
      core * 0.42
    );

    float alpha =
      (core * 0.95 + glow * 0.55)
      * mask
      * vAlpha;

    gl_FragColor = vec4(
      finalColor,
      clamp(alpha, 0.0, 1.0)
    );

    #include <colorspace_fragment>
  }
`;