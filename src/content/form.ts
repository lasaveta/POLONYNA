import { withBase } from '../utils/path';

export default {
  name: { label: 'Enter your name', error: 'Please enter a correct name: more than 3 characters' },
  phone: {
    label: 'Enter your phone number',
    error: 'Please enter a correct phone number: 12 digits',
  },
  submit: 'REQUEST A CALL',
  success: withBase('/thank-you/'), // сторінка після відправки
};
