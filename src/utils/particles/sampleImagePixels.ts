
export interface ParticleSample {
  positions: Float32Array;
  seeds: Float32Array;
  sizes: Float32Array;
  count: number;
}

// Generador pseudoaleatorio reproducible
function createRandom(seed: number) {
  let value = seed >>> 0;

  return () => {
    value =
      (Math.imul(value, 1664525) + 1013904223) >>> 0;

    return value / 4294967296;
  };
}

export function sampleImagePixels(
  image: HTMLImageElement,
  count = 8000
): ParticleSample {

  const canvas = document.createElement("canvas");

  const originalWidth =
    image.naturalWidth || image.width;

  const originalHeight =
    image.naturalHeight || image.height;

  // Reducir la resolución de muestreo
  // para evitar procesar millones de píxeles
  const scale = Math.min(
    1,
    512 / Math.max(originalWidth, originalHeight)
  );

  canvas.width = Math.max(
    1,
    Math.round(originalWidth * scale)
  );

  canvas.height = Math.max(
    1,
    Math.round(originalHeight * scale)
  );

  const context = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!context) {
    throw new Error(
      "No fue posible crear el contexto Canvas 2D."
    );
  }

  context.drawImage(
    image,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const imageData = context.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const pixels = imageData.data;

  const visiblePixels: number[] = [];

  // Identificar píxeles visibles
  for (let i = 0; i < pixels.length; i += 4) {

    const alpha = pixels[i + 3];

    if (alpha > 140) {
      visiblePixels.push(i / 4);
    }
  }

  if (visiblePixels.length === 0) {
    return {
      positions: new Float32Array(0),
      seeds: new Float32Array(0),
      sizes: new Float32Array(0),
      count: 0,
    };
  }

  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);

  const random = createRandom(2026);

  for (let i = 0; i < count; i++) {

    const pixelIndex =
      visiblePixels[
        Math.floor(random() * visiblePixels.length)
      ];

    const pixelX =
      pixelIndex % canvas.width;

    const pixelY =
      Math.floor(pixelIndex / canvas.width);

    // Coordenadas normalizadas de -0.5 a 0.5
    const x =
      (pixelX + 0.5) / canvas.width - 0.5;

    const y =
      0.5 - (pixelY + 0.5) / canvas.height;

    positions[i * 3] = x;

    positions[i * 3 + 1] = y;

    positions[i * 3 + 2] = 0;

    seeds[i] = random();

    sizes[i] = 1.15 + random() * 2.8;
  }

  return {
    positions,
    seeds,
    sizes,
    count,
  };
}
