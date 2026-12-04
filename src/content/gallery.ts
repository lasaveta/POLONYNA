import forest from '../assets/gallery/forest.png';
import interior from '../assets/gallery/interior.png';
import river from '../assets/gallery/river.png';
import sheep from '../assets/gallery/sheep.png';
import tea from '../assets/gallery/tea.png';

export default {
  title: 'Fog, tea, and firelight:\nlittle moments of meadow life.',
  prev: 'Previous photo',
  next: 'Next photo',
  // Рівно 5 фото: перше — крайнє ліворуч, третє — велике в центрі.
  // position — яку частину фото показувати, коли воно обрізане
  photos: [
    { src: forest, alt: 'Path covered with fallen leaves in an autumn forest', position: 'center' },
    { src: interior, alt: 'Bed by a fireplace under a slanted window with a forest view', position: 'center' },
    { src: river, alt: 'A-frame house by a mountain river with chairs around a fire pit', position: 'center' },
    { src: sheep, alt: 'Sheep grazing on a green hillside in the fog', position: 'center' },
    { src: tea, alt: 'Cup of tea and a plaid blanket on a wooden railing above misty mountains', position: '50% 68%' },
  ],
};
