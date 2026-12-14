import { english as content } from './en-data.js?v=bilingual-1';
import { english as interfaceText } from './en-ui.js?v=shared-1';
import { createTranslator, initializeSiteLanguage, language } from '../site-language.js?v=shared-1';

export { language };

export const t = createTranslator(interfaceText, content);

export function initializeLanguage() {
  initializeSiteLanguage(t);
}
