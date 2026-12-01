
export const dissolveNoiseGLSL = `

  float random(vec2 p) {
    return fract(
      sin(
        dot(p, vec2(127.1, 311.7))
      ) * 43758.5453123
    );
  }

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

  float fbm(vec2 p) {

    float value = 0.0;
    float amplitude = 0.5;

    for(int i = 0; i < 4; i++) {

      value += amplitude * noise(p);

      p *= 2.0;

      amplitude *= 0.5;
    }

    return value;
  }

  float getDissolvePattern(vec2 uv) {

    float largeNoise =
      fbm(uv * 12.0);

    float smallNoise =
      noise(uv * 120.0);

    return
      largeNoise * 0.65 +
      smallNoise * 0.20 +
      (1.0 - uv.y) * 0.15;
  }

`;
