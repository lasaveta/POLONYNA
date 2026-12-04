import map from '../assets/faq/map.png';

export default {
  title: 'Good to know.',
  intro: "Still have questions? We're here to help.",
  items: [
    {
      number: '01',
      question: 'How do I get there?',
      answer:
        'The meadow is a 25-minute drive from the nearest town. We send a detailed route and GPS pin after booking, and can arrange a transfer from the station.',
    },
    {
      number: '02',
      question: 'What are check-in and check-out times?',
      answer: 'Check-in is from 1 pm, check-out by 11 am. Need a different time? Just ask.',
    },
    {
      number: '03',
      question: 'Can I bring my pet?',
      answer:
        'Yes, in Smereka, Buk and Verkhovyna. Please let us know in advance, and we will prepare a bed and bowls.',
    },
    {
      number: '04',
      question: 'Is there Wi-Fi and phone signal?',
      answer:
        'Fast Wi-Fi in every cabin, and mobile signal is stable. There is no TV, on purpose.',
    },
  ],
  map: {
    src: map,
    alt: 'Map of Polonyna with the Smereka, Buk and Verkhovyna houses. Open the Carpathians in Google Maps',
    href: 'https://www.google.com/maps/search/?api=1&query=Carpathian+Mountains%2C+Ukraine',
  },
};
