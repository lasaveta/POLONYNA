import { withBase } from '../utils/path';
import mountains from '../assets/footer/mountains.png';

export default {
  title: 'Polonyna',
  // Перенесення рядка діє лише на мобільному
  tagline: `A Little Closer
to What Matters.`,
  menu: 'MENU',
  address: 'VISIT US',
  contacts: 'OUR CONTACTS',
  privacy: { text: 'Privacy Policy', href: withBase('/privacy/') },
  image: { src: mountains, alt: '' },
};
