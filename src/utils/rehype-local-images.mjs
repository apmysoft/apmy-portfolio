import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import sharp from 'sharp';
import sizes from '../data/image-sizes.json' with { type: 'json' };
import { proseSizes, variantPath } from './image-sizes.mjs';

/** Reserve each local image's space without altering the author's source or pixels. */
export default function localImages() {
    const publicRoot = resolve('public');
    return async function transform(tree) {
        const images = [];
        function visit(node) {
            if (node.type === 'element' && node.tagName === 'img' && String(node.properties?.src).startsWith('/images/')) images.push(node);
            node.children?.forEach(visit);
        }
        visit(tree);
        await Promise.all(images.map(async (node, index) => {
            const file = resolve(publicRoot, `.${decodeURIComponent(node.properties.src)}`);
            if (!file.startsWith(`${publicRoot}${sep}`)) throw new Error('Imagen fuera de public/');
            const metadata = await sharp(await readFile(file)).metadata();
            node.properties.width = metadata.width;
            node.properties.height = metadata.height;
            node.properties.loading = index === 0 ? 'eager' : 'lazy';
            // The first image is usually the largest paint of an entry: fetch it first.
            if (index === 0) node.properties.fetchPriority = 'high';
            node.properties.decoding = 'async';
            // Smaller copies listed by scripts/generar-tamanos.mjs: an image not in
            // the manifest keeps working, it just has no srcset.
            const variants = sizes[decodeURIComponent(node.properties.src)]?.widths ?? [];
            if (variants.length) {
                node.properties.srcSet = [...variants.map(w => `${variantPath(node.properties.src, w)} ${w}w`), `${node.properties.src} ${metadata.width}w`].join(', ');
                node.properties.sizes = proseSizes;
            }
        }));
        // Dense screenshots remain readable on narrow screens through their original.
        function linkScreenshots(node) {
            if (!node.children) return;
            node.children = node.children.map(child => {
                if (node.tagName !== 'a' && child.tagName === 'img' && /^\/images\/(caliber-guard|mi-canal-youtube)\//.test(child.properties.src)) {
                    return { type: 'element', tagName: 'a', properties: {
                        href: child.properties.src,
                        className: ['screenshot-original'],
                        ariaLabel: `Abrir imagen a tamaño original: ${child.properties.alt ?? ''}`,
                    }, children: [child] };
                }
                linkScreenshots(child);
                return child;
            });
        }
        linkScreenshots(tree);
    };
}
