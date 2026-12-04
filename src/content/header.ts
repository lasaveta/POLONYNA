import { withBase } from '../utils/path';
import logo from '../assets/hero/logo.svg';

export default {
  logo: { src: logo, alt: 'Polonyna' },
  nav: {
    label: 'Main',
    links: [
      { text: 'About', href: withBase('/#about') },
      { text: 'Views', href: withBase('/#views') },
      { text: 'Houses', href: withBase('/#houses') },
      { text: 'FAQ', href: withBase('/#faq') },
    ],
  },
};
