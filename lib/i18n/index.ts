import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';
import en from './locales/en.json';
import zh from './locales/zh.json';
import vi from './locales/vi.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import th from './locales/th.json';

const i18n = new I18n({
  en,
  zh,
  vi,
  ja,
  ko,
  th,
});

i18n.locale = Localization.getLocales()[0].languageCode || 'en';
i18n.enableFallback = true;
i18n.defaultLocale = 'en';

export default i18n;
