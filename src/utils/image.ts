import type { ImageMetadata } from 'astro';

// Фото з адмінки лежать у public/images. Імпорт дає Astro стиснути їх і підставити правильну адресу
const images = import.meta.glob<ImageMetadata>(
  '/public/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' },
);

/** Знаходить фото за шляхом з адмінки, наприклад /images/about/house.png */
export function getImage(path: string) {
  const image = images[`/public${path}`];
  if (!image) throw new Error(`Не знайдено зображення: public${path}`);
  return image;
}

/** Розміри фото для різних екранів: телефон вантажить менший файл. max — найбільша ширина */
export function responsive(src: ImageMetadata, max: number, widths: number[]) {
  const width = Math.min(max, src.width);
  return { width, widths: [...widths.filter((item) => item < width), width] };
}

/** Фото з адмінки у вигляді, який чекають секції */
export const toPhoto = ({ image, alt }: { image: string; alt: string }) => ({
  src: getImage(image),
  alt,
});
