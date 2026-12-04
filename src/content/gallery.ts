import gallery from './cms/gallery.json';
import { toPhoto } from '../utils/image';

// Тексти й фото з адмінки лежать у cms/gallery.json.
// Рівно 5 фото: перше — крайнє ліворуч, третє — велике в центрі.
// position — яку частину фото показувати, коли воно обрізане
export default {
  ...gallery,
  photos: gallery.photos.map((photo) => ({ ...toPhoto(photo), position: photo.position })),
};
