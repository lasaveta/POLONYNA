import background from '../assets/hero/background.jpg';
import backgroundMobile from '../assets/hero/background-mobile.jpg';
import day from '../assets/hero/background-day.jpg';
import dayMobile from '../assets/hero/background-day-mobile.jpg';
import sunset from '../assets/hero/background-sunset.jpg';
import sunsetMobile from '../assets/hero/background-sunset-mobile.jpg';
import night from '../assets/hero/background-night.jpg';
import nightMobile from '../assets/hero/background-night-mobile.jpg';
import house from '../assets/hero/house.png';
import houseNight from '../assets/hero/house-night.png';
import sky from '../assets/hero/sky.png';
import skyMobile from '../assets/hero/sky-mobile.png';

export default {
  title: 'Polonyna',
  // Фото з макета, воно ж світанок в анімації
  background: { src: background, mobile: backgroundMobile, alt: '' },
  house: {
    src: house,
    mobile: house,
    alt: 'Dark timber A-frame house with glowing windows on a misty mountain meadow',
  },
  // Те саме фото в інший час доби
  day: { src: day, mobile: dayMobile, alt: '' },
  sunset: { src: sunset, mobile: sunsetMobile, alt: '' },
  night: { src: night, mobile: nightMobile, alt: '' },
  houseNight: { src: houseNight, mobile: houseNight, alt: '' },
  // Маска неба: за нею сонце ховається за гори
  sky: { src: sky, mobile: skyMobile },
};
