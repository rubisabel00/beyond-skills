
import { dissolveNoiseGLSL } from "./dissolve.noise";

export const dissolveFragmentShader = `

  uniform sampler2D uTexture;

  uniform float uProgress;
  uniform float uEdgeWidth;

  uniform vec3 uEdgeColor;

  varying vec2 vUv;

  ${dissolveNoiseGLSL}

  void main() {

    vec4 textureColor =
      texture2D(uTexture, vUv);

    // Eliminar el fondo transparente
    if(textureColor.a < 0.01) {
      discard;
    }

    // Conservar la imagen original
    if(uProgress <= 0.001) {

      gl_FragColor = textureColor;

      #include <colorspace_fragment>

      return;
    }

    // Desaparición completa
    if(uProgress >= 0.999) {
      discard;
    }

    // Patrón compartido de disolución
    float dissolvePattern =
      getDissolvePattern(vUv);

    float threshold = mix(
      -uEdgeWidth,
      1.0,
      uProgress
    );

    float difference =
      dissolvePattern - threshold;

    if(difference < 0.0) {
      discard;
    }

    // Bordes energéticos
    float edge =
      1.0 - smoothstep(
        0.0,
        uEdgeWidth,
        difference
      );

    vec3 finalColor = mix(
      textureColor.rgb,
      uEdgeColor * 1.4,
      edge
    );

    gl_FragColor = vec4(
      finalColor,
      textureColor.a
    );

    #include <colorspace_fragment>
  }
`;
