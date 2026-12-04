import contacts from './cms/contacts.json';

// Телефон, адреса й email з адмінки лежать у cms/contacts.json
export default {
  phone: { text: contacts.phone, href: `tel:${contacts.phone.replace(/[^\d+]/g, '')}` },
  email: { text: contacts.email, href: `mailto:${contacts.email}` },
  address: { text: contacts.address, href: contacts.addressLink },
  copied: 'Copied',
};
