export type LanguageOption = {
  code: string;
  nativeName: string;
  englishName: string;
};

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian' },
  { code: 'uk', nativeName: 'Українська', englishName: 'Ukrainian' },
  { code: 'be', nativeName: 'Беларуская', englishName: 'Belarusian' },
  { code: 'pl', nativeName: 'Polski', englishName: 'Polish' },
  { code: 'cs', nativeName: 'Čeština', englishName: 'Czech' },
  { code: 'sk', nativeName: 'Slovenčina', englishName: 'Slovak' },
  { code: 'sl', nativeName: 'Slovenščina', englishName: 'Slovenian' },
  { code: 'hr', nativeName: 'Hrvatski', englishName: 'Croatian' },
  { code: 'sr', nativeName: 'Српски', englishName: 'Serbian' },
  { code: 'bs', nativeName: 'Bosanski', englishName: 'Bosnian' },
  { code: 'mk', nativeName: 'Македонски', englishName: 'Macedonian' },
  { code: 'bg', nativeName: 'Български', englishName: 'Bulgarian' },
  { code: 'sq', nativeName: 'Shqip', englishName: 'Albanian' },
  { code: 'ro', nativeName: 'Română', englishName: 'Romanian' },
  { code: 'hu', nativeName: 'Magyar', englishName: 'Hungarian' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German' },
  { code: 'nl', nativeName: 'Nederlands', englishName: 'Dutch' },
  { code: 'fr', nativeName: 'Français', englishName: 'French' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese' },
  { code: 'ca', nativeName: 'Català', englishName: 'Catalan' },
  { code: 'gl', nativeName: 'Galego', englishName: 'Galician' },
  { code: 'eu', nativeName: 'Euskara', englishName: 'Basque' },
  { code: 'ga', nativeName: 'Gaeilge', englishName: 'Irish' },
  { code: 'cy', nativeName: 'Cymraeg', englishName: 'Welsh' },
  { code: 'gd', nativeName: 'Gàidhlig', englishName: 'Scottish Gaelic' },
  { code: 'lb', nativeName: 'Lëtzebuergesch', englishName: 'Luxembourgish' },
  { code: 'fy', nativeName: 'Frysk', englishName: 'West Frisian' },
  { code: 'da', nativeName: 'Dansk', englishName: 'Danish' },
  { code: 'sv', nativeName: 'Svenska', englishName: 'Swedish' },
  { code: 'nb', nativeName: 'Norsk bokmål', englishName: 'Norwegian Bokmål' },
  { code: 'nn', nativeName: 'Norsk nynorsk', englishName: 'Norwegian Nynorsk' },
  { code: 'is', nativeName: 'Íslenska', englishName: 'Icelandic' },
  { code: 'fo', nativeName: 'Føroyskt', englishName: 'Faroese' },
  { code: 'fi', nativeName: 'Suomi', englishName: 'Finnish' },
  { code: 'et', nativeName: 'Eesti', englishName: 'Estonian' },
  { code: 'lv', nativeName: 'Latviešu', englishName: 'Latvian' },
  { code: 'lt', nativeName: 'Lietuvių', englishName: 'Lithuanian' },
  { code: 'el', nativeName: 'Ελληνικά', englishName: 'Greek' },
  { code: 'mt', nativeName: 'Malti', englishName: 'Maltese' },
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish' },
  { code: 'hy', nativeName: 'Հայերեն', englishName: 'Armenian' },
  { code: 'ka', nativeName: 'ქართული', englishName: 'Georgian' },
  { code: 'az', nativeName: 'Azərbaycanca', englishName: 'Azerbaijani' },
  { code: 'rm', nativeName: 'Rumantsch', englishName: 'Romansh' },
];

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

export function isLanguageCode(code: string): boolean {
  return LANGUAGE_CODES.includes(code);
}
