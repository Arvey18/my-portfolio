import { Language } from '@/types/language';

// Languages offered by the language switcher. Each `code` must match a file in
// public/locales (e.g. "de" -> public/locales/de.json).
const Languages: Language[] = [
  {
    code: 'en',
    label: 'English',
  },
  {
    code: 'de',
    label: 'German',
  },
  {
    code: 'pt-PT',
    label: 'Portuguese',
  },
];

export default Languages;
