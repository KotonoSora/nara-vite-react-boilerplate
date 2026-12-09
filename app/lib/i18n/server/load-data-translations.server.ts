import {
  arabicTranslations,
  chineseTranslations,
  englishTranslations,
  frenchTranslations,
  hindiTranslations,
  japaneseTranslations,
  spanishTranslations,
  thaiTranslations,
  vietnameseTranslations,
} from "@kotonosora/i18n-locales";

import type { SupportedLanguage } from "@kotonosora/i18n-types";

export async function loadDataTranslations(language: SupportedLanguage) {
  switch (language) {
    case "en":
      return englishTranslations;
    case "es":
      return spanishTranslations;
    case "fr":
      return frenchTranslations;
    case "zh":
      return chineseTranslations;
    case "hi":
      return hindiTranslations;
    case "ar":
      return arabicTranslations;
    case "vi":
      return vietnameseTranslations;
    case "ja":
      return japaneseTranslations;
    case "th":
      return thaiTranslations;
    default:
      // Fallback to English if language not supported
      return englishTranslations;
  }
}
