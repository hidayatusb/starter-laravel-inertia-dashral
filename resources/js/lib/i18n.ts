// The dashboard's languages. English only for this starter.

export const localeInfo = {
    en: { label: 'English', dir: 'ltr' as const, intl: 'en-US' },
};

export type Locale = keyof typeof localeInfo;
export const locales = Object.keys(localeInfo) as Locale[];
export const defaultLocale: Locale = 'en';
