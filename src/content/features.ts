import features from './cms/features.json';
import lake from '../assets/features/lake.png';
import { toNumber } from '../utils/number';

export default {
  // \n — перенесення рядків, як у макеті
  title: 'Everything\nyou need.\nNothing you\ndon’t.',
  image: {
    src: lake,
    alt: 'Person sitting on a wooden pier by a misty lake, with a lit A-frame cabin on the shore',
  },
  // Картки з адмінки лежать у cms/features.json
  items: features.items.map((item, i) => ({ number: toNumber(i), ...item })),
};
