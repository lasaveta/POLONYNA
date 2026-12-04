import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('../assets/houses/*/*.jpg', {
  eager: true,
  import: 'default',
});

// Фото лежать у src/assets/houses/<папка>/1.jpg … 7.jpg, підписи — у тому ж порядку
const photos = (folder: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: images[`../assets/houses/${folder}/${i + 1}.jpg`], alt }));

export default {
  labels: {
    details: 'Details',
    features: 'Features',
    included: 'Included in every house',
    from: 'From',
    perNight: 'UAH / night',
    calendar: 'Calendar',
    reserve: 'Reserve',
    showPhoto: 'Show photo',
    more: 'Read more',
    less: 'Hide',
    prev: 'Previous house',
    next: 'Next house',
  },
  included:
    'firewood · linen & towels · fast Wi-Fi · free parking · coffee & tea · fully equipped kitchen',
  // booked — зайняті дати, які не можна обрати, обидві включно.
  // Бронювання з сайту додаються самі з таблиці заявок, тут — лише додаткові:
  // booked: [{ from: '2026-12-19', to: '2026-12-23' }]
  items: [
    {
      name: 'Smereka',
      text: 'The most private house, tucked between dark spruces. A reading nook by the window and a stove that warms the whole room.',
      details: 'Sleeps 2 · 1 bedroom · King-size bed · 1 bathroom · 45 m²',
      features:
        'Wood-burning fireplace · Forest view · Reading nook · Private terrace · Pets welcome',
      price: '2000',
      booked: [] as { from: string; to: string }[],
      photos: photos('smereka', [
        'Smereka house with a lit terrace among dark spruces in the fog',
        'Living room with a wood stove and a wall of windows facing the forest',
        'Bedroom with a king-size bed and a forest view',
        'Bathroom with a stone sink and a glass shower',
        'Terrace with two armchairs and lanterns in the rain',
        'Spruce forest seen through a floor-to-ceiling window',
        'Reading nook with a leather armchair, a book and a cup of tea',
      ]),
    },
    {
      name: 'Buk',
      text: 'Surrounded by beech trees that turn amber every autumn. A hot tub on the deck and long evenings under the open sky.',
      details: 'Sleeps 4 · 2 bedroom · 1 king + 2 single beds · 1 bathroom · 70 m²',
      features:
        'Hot tub on the deck · Wood-burning fireplace · Sunset deck · BBQ area · Board games · Pets welcome',
      price: '2800',
      booked: [] as { from: string; to: string }[],
      photos: photos('buk', [
        'Buk house with glowing windows among amber beech trees',
        'Living room with a fireplace, a dining table and autumn trees outside',
        'Bathroom with a freestanding tub by a panoramic window',
        'Bedroom with a king-size bed under a sloped wooden ceiling',
        'Steaming hot tub on the deck in the autumn forest',
        'Bedroom with two single beds and a forest view',
        'Board game on a wooden table in front of a stone fireplace',
      ]),
    },
    {
      name: 'Verkhovyna',
      text: 'Floor-to-ceiling glass facing the valley. Wake up to fog below you and the first light on the ridge.',
      details: 'Sleeps 3 · 1 bedroom + loft · 1 king + loft single beds · 1 bathroom · 60 m²',
      features:
        'Panoramic windows · Wood stove · Sunrise view · Private terrace · Pets welcome · Espresso machine · Blackout curtains',
      price: '2000',
      booked: [] as { from: string; to: string }[],
      photos: photos('verkhovyna', [
        'Verkhovyna house on a grassy ridge at sunrise',
        'Living room with panoramic windows over a misty valley',
        'Bedroom with a king-size bed and a sunrise view',
        'Kitchen with a wooden island, bar stools and an espresso machine',
        'Sunrise over the foggy valley through a glass wall',
        'Bathroom with a freestanding tub and a mountain view',
        'Dog walking on the terrace beside two armchairs',
      ]),
    },
  ],
};
