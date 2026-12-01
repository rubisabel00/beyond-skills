export const energyFragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;

  varying vec2 vUv;

  void main() {

    float flow = sin(
      vUv.x * 18.0 - uTime * 1.2
    );

    float pulse =
      0.75 + flow * 0.25;

    float fadeIn =
      smoothstep(0.0, 0.25, vUv.x);

    float fadeOut =
      1.0 - smoothstep(
        0.70, 1.0, vUv.x
      );

    float alpha =
      pulse * fadeIn * fadeOut;

    vec3 color = mix(
      uColor,
      vec3(1.0),
      0.35 + pulse * 0.15
    );

    gl_FragColor = vec4(
      color * 1.15,
      alpha * 0.75
    );
  }
`;