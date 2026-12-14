import { english as content } from './en-data.js?v=bilingual-1';
import { english as interfaceText } from './en-ui.js?v=header-1';
import { initializeSiteLanguage, language } from '../site-language.js?v=header-1';

export { language };

export function t(value, fields) {
  const translation = language === 'en' && typeof value === 'string' ? (interfaceText[value] ?? content[value] ?? value) : value;
  return fields ? translation.replace(/\{(\w+)\}/g, (match, key) => fields[key] ?? match) : translation;
}

export function initializeLanguage() {
  initializeSiteLanguage(t);
}
