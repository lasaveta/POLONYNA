import about from './cms/about.json';
import { toPhoto } from '../utils/image';

// Тексти й фото з адмінки лежать у cms/about.json
export default {
  title: about.title,
  intro: about.intro,
  //   — нерозривний пробіл, щоб рядок переносився, як у макеті
  note: 'Here the day is set by light: fog in the valley at dawn, a fire in the hearth at dusk.',
  house: toPhoto(about.house),
  valley: toPhoto(about.valley),
};
