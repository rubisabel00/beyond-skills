
export const dissolveFragmentShader = `
  uniform sampler2D uTexture;

  uniform float uProgress;
  uniform float uEdgeWidth;

  uniform vec3 uEdgeColor;

  varying vec2 vUv;

  // Generador pseudoaleatorio
  float random(vec2 p) {

    return fract(
      sin(
        dot(p, vec2(127.1, 311.7))
      ) * 43758.5453123
    );
  }

  // Ruido interpolado
  float noise(vec2 p) {

    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(a, b, u.x),
      mix(c, d, u.x),
      u.y
    );
  }

  // Ruido fractal multicapa
  float fbm(vec2 p) {

    float value = 0.0;
    float amplitude = 0.5;

    for(int i = 0; i < 5; i++) {

      value += amplitude * noise(p);

      p *= 2.0;

      amplitude *= 0.5;
    }

    return value;
  }

  void main() {

    vec4 textureColor =
      texture2D(uTexture, vUv);

    // Conservar la transparencia
    // original de la imagen WebP
    if(textureColor.a < 0.01) {
      discard;
    }

    // Estado inicial
    if(uProgress <= 0.001) {

      gl_FragColor = textureColor;

      #include <colorspace_fragment>

      return;
    }

    // Estado final
    if(uProgress >= 0.999) {
      discard;
    }

    // Patrón orgánico de fragmentación
    float dissolveNoise = fbm(
      vUv * 45.0
    );

    // Combinar ruido y dirección
    float pattern =
      dissolveNoise * 0.7 +
      (1.0 - vUv.y) * 0.3;

    float threshold = mix(
      -uEdgeWidth,
      1.0,
      uProgress
    );

    float difference =
      pattern - threshold;

    // Eliminar fragmentos
    if(difference < 0.0) {
      discard;
    }

    // Borde luminoso
    float edge =
      1.0 - smoothstep(
        0.0,
        uEdgeWidth,
        difference
      );

    vec3 finalColor = mix(
      textureColor.rgb,
      uEdgeColor,
      edge * 0.85
    );

    gl_FragColor = vec4(
      finalColor,
      textureColor.a
    );

    #include <colorspace_fragment>
  }
`;
