import type { Locale } from '../i18n/translations';
import { CORPORATE_EN_ES } from './corporateDataEnEs';
import { CORPORATE_FR_PT_ZH } from './corporateDataFrPtZh';
import type { CorporateSectionContent } from './corporateTypes';

export const CORPORATE_CONTENT: Record<Locale, CorporateSectionContent> = {
  en: CORPORATE_EN_ES.en,
  es: CORPORATE_EN_ES.es,
  fr: CORPORATE_FR_PT_ZH.fr,
  pt: CORPORATE_FR_PT_ZH.pt,
  zh: CORPORATE_FR_PT_ZH.zh,
};
