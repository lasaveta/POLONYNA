import { withBase } from '../utils/path';

export default {
  name: { label: 'Enter your name', error: 'Please enter a correct name: more than 3 characters' },
  phone: {
    label: 'Enter your phone number',
    error: 'Please enter a correct phone number: 12 digits',
  },
  submit: 'REQUEST A CALL',
  sending: 'SENDING...',
  failed: 'We could not send your request. Please try again or call us.',
  // Google Apps Script, який записує заявки в таблицю й надсилає в Telegram
  endpoint:
    'https://script.google.com/macros/s/AKfycbxGRJRB5bE6UyvoxF8i9VsYirFhGf0hTLOVE58FjnUvhoLOz-Rpf3nfecO9zhpd83fI/exec',
  success: withBase('/thank-you/'), // сторінка після відправки
};
