import faq from './cms/faq.json';
import { toPhoto } from '../utils/image';
import { toNumber } from '../utils/number';

export default {
  title: 'Good to know.',
  intro: "Still have questions? We're here to help.",
  // Питання й карта з адмінки лежать у cms/faq.json
  items: faq.items.map((item, i) => ({ number: toNumber(i), ...item })),
  map: { ...toPhoto(faq.map), href: faq.map.link },
};
