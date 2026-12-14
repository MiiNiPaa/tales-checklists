import { english as content } from './en-data.js?v=bilingual-1';
import { english as interfaceText } from './en-ui.js?v=bilingual-1';

const selection = new URLSearchParams(globalThis.location?.search).get('lang');
let storedLanguage;
try { storedLanguage = /(?:^|;\s*)tales_language=(en|ru)(?:;|$)/.exec(globalThis.document?.cookie || '')?.[1]; } catch { /* Use the page's default language. */ }
export const language = selection === 'ru' || selection === 'en' ? selection : storedLanguage || 'ru';

export function t(value, fields) {
  const translation = language === 'en' && typeof value === 'string' ? (interfaceText[value] ?? content[value] ?? value) : value;
  return fields ? translation.replace(/\{(\w+)\}/g, (match, key) => fields[key] ?? match) : translation;
}

export function initializeLanguage() {
  if (selection === language) {
    try { document.cookie = `tales_language=${language}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`; }
    catch { /* Links still select the language when cookies are disabled. */ }
  }
  document.documentElement.lang = language;
  if (language === 'en') {
    document.title = t(document.title);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.nodeValue.trim();
      const text = t(value);
      if (value && text !== value) node.nodeValue = node.nodeValue.replace(value, text);
    }
    for (const element of document.querySelectorAll('[aria-label], [placeholder], meta[name="description"]')) {
      for (const attribute of ['aria-label', 'placeholder', 'content']) {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, t(element.getAttribute(attribute)));
      }
    }
  }
  for (const link of document.querySelectorAll('[data-language]')) {
    const target = link.dataset.language;
    const setDestination = () => {
      const url = new URL(location.href);
      url.searchParams.set('lang', target);
      link.href = url.href;
    };
    setDestination();
    if (target === language) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', setDestination);
    window.addEventListener('hashchange', setDestination);
  }
}
