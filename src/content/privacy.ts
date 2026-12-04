// ШАБЛОН. Перед публікацією заміни все у [квадратних дужках] і покажи текст юристу
export default {
  meta: {
    title: 'Privacy Policy — Polonyna',
    description: 'How Polonyna collects, uses and protects your personal data.',
  },
  title: 'Privacy Policy',
  updated: 'Last updated: 4 December 2026',
  intro:
    'This policy explains what personal data we collect when you use the Polonyna website, why we need it, and what choices you have.',
  sections: [
    {
      title: 'Who we are',
      text: [
        'This website is run by [company or owner name], registered at [legal address] (“Polonyna”, “we”). We are responsible for the personal data you share with us here.',
      ],
    },
    {
      title: 'What we collect',
      text: ['We only collect the data you enter in the forms on this website:'],
      list: [
        'your name;',
        'your phone number;',
        'the house and dates you selected, if you send a reservation request.',
      ],
    },
    {
      title: 'How we use it',
      text: ['We use your data to:'],
      list: [
        'call you back and answer your questions;',
        'confirm the details of your stay;',
        'meet our legal obligations.',
      ],
      after: 'We do not sell your data or use it for advertising.',
    },
    {
      title: 'Legal basis',
      text: [
        'We process your data because you asked us to contact you or to arrange a stay, and where the law requires us to keep certain records. [Confirm the legal basis with a lawyer.]',
      ],
    },
    {
      title: 'Who we share it with',
      text: [
        'Your request may pass through services that help us run the website and receive messages: [hosting provider, email or messenger service]. We may also disclose data when the law requires it.',
      ],
    },
    {
      title: 'How long we keep it',
      text: [
        'We keep your request for [retention period], or longer if the law requires it. After that we delete it.',
      ],
    },
    {
      title: 'Cookies and external links',
      text: [
        '[Describe the cookies and analytics tools used on the website, or state that there are none.]',
        'Some links open Google Maps. Once you follow them, the privacy policy of Google applies.',
      ],
    },
    {
      title: 'Your rights',
      text: [
        'You can ask us to show, correct or delete your personal data, or to stop using it. You can also complain to the data protection authority in your country.',
      ],
    },
    {
      title: 'Changes to this policy',
      text: ['We may update this policy. The current version is always on this page.'],
    },
  ],
  contacts: {
    title: 'Contact us',
    text: 'For any questions about your personal data, call or write to us:',
  },
  back: 'Back to site',
};
