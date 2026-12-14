const requestedLanguage = new URLSearchParams(globalThis.location?.search).get('lang');
let savedLanguage;
try { savedLanguage = /(?:^|;\s*)tales_language=(en|ru)(?:;|$)/.exec(globalThis.document?.cookie || '')?.[1]; }
catch { /* The browser language or a link can select the locale without cookies. */ }

const browserLanguage = globalThis.navigator?.language || globalThis.navigator?.languages?.[0] || '';
export const language = requestedLanguage === 'ru' || requestedLanguage === 'en'
  ? requestedLanguage
  : savedLanguage || (/^ru(?:[-_]|$)/i.test(browserLanguage) ? 'ru' : 'en');

function localizedUrl(destination, locale) {
  const url = new URL(destination, location.href);
  url.searchParams.set('lang', locale);
  return url.href;
}

export function initializeSiteLanguage(translate) {
  if (savedLanguage !== language) {
    try { document.cookie = `tales_language=${language}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`; }
    catch { /* In-site links also carry the language. */ }
  }
  document.documentElement.lang = language;
  if (language === 'en') {
    document.title = translate(document.title);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.nodeValue.trim();
      const text = translate(value);
      if (value && text !== value) node.nodeValue = node.nodeValue.replace(value, text);
    }
    for (const element of document.querySelectorAll('[aria-label], [placeholder], meta[name="description"]')) {
      for (const attribute of ['aria-label', 'placeholder', 'content']) {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, translate(element.getAttribute(attribute)));
      }
    }
  }
  for (const link of document.querySelectorAll('[data-language]')) {
    const target = link.dataset.language;
    const setDestination = () => { link.href = localizedUrl(location.href, target); };
    setDestination();
    if (target === language) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', setDestination);
    window.addEventListener('hashchange', setDestination);
  }
  for (const link of document.querySelectorAll('a[data-site-nav]')) {
    link.href = localizedUrl(link.href, language);
  }
}
