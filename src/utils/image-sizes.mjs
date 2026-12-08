// Anchos reducidos que se generan para cada imagen de las entradas. El texto
// ocupa como mucho 852 px CSS (contenedor de 900 menos 1,5rem por lado).
export const sizeSteps = [640, 960, 1280];

/** Media condition for the editorial column: full width minus padding, up to 852px. */
export const proseSizes = '(max-width: 900px) calc(100vw - 3rem), 852px';

/** Widths smaller than the original, the only ones worth generating. */
export const variantWidths = width => sizeSteps.filter(step => step < width);

/** Public path of a variant: /images/a/foto.jpg -> /images/a/foto.640w.webp */
export const variantPath = (source, width) => source.replace(/\.[^./]+$/, `.${width}w.webp`);
