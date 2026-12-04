import houses from './cms/houses.json';
import { toPhoto } from '../utils/image';

interface Range {
  from: string;
  to: string;
}

// Зайняті дати, які не можна обрати, обидві включно.
// Бронювання з сайту додаються самі з таблиці заявок, тут — лише додаткові:
// Smereka: [{ from: '2026-12-19', to: '2026-12-23' }]
const booked: Record<string, Range[]> = {};

// Тексти й фото з адмінки лежать у cms/houses.json
export default {
  labels: {
    ...houses.headings,
    ...houses.price,
    ...houses.buttons,
    showPhoto: 'Show photo',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    prev: 'Previous house',
    next: 'Next house',
  },
  included: houses.included,
  items: houses.items.map((house) => ({
    ...house,
    booked: booked[house.name] ?? [],
    photos: house.photos.map(toPhoto),
  })),
};
