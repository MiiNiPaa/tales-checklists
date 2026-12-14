import { migrateCookies, read, write } from './checklist-storage.js?v=shared-1';

const languageKey = 'tales:language';
const supported = value => value === 'ru' || value === 'en';
migrateCookies('tales:language:cookie-migrated', cookies => {
  const value = cookies.get('tales_language');
  return supported(value) ? [[languageKey, value]] : [];
});

const requestedLanguage = new URLSearchParams(globalThis.location?.search).get('lang');
const savedLanguage = read(languageKey);

const browserLanguage = globalThis.navigator?.language || globalThis.navigator?.languages?.[0] || '';
export const language = supported(requestedLanguage)
  ? requestedLanguage
  : supported(savedLanguage) ? savedLanguage : (/^ru(?:[-_]|$)/i.test(browserLanguage) ? 'ru' : 'en');

const sharedEnglish = {
  'Язык': 'Language',
  'Выбор игры': 'Game selection',
  'Категории': 'Categories',
  'Все категории': 'All categories',
  'Без фильтра': 'No filter',
  'Показать': 'Show',
  'Скрыть': 'Hide',
  'Сбросить категории': 'Reset categories',
  'Фильтры по категориям': 'Category filters',
  '«Показать» оставляет записи из любой выбранной категории. «Скрыть» исключает категорию.': '“Show” keeps entries from any selected category. “Hide” excludes that category.',
  'Браузер заблокировал сохранение. Изменения действуют до перезагрузки.': 'Browser storage is blocked. Changes will last until reload.',
  'Разделы чеклиста': 'Checklist sections',
  'Маршрут': 'Route',
  'Сценки': 'Skits',
  'Номер, название или локация': 'Number, title, or location',
  'Отметки общие с маршрутом. Выберите сюжетный этап, чтобы перейти к окну просмотра.': 'Checks are shared with the route. Select a story stage to see when to watch the skit.',
  'Открыть в списке сценок': 'Open in the skit checklist',
  'Условие в указателе': 'Trigger in the skit index',
  '{done}/{total} подцелей': '{done}/{total} subgoals',
  '{done} из {total} отмечено': '{done} of {total} checked',
  'Показано {shown} из {total}': 'Showing {shown} of {total}',
};

export function createTranslator(...translations) {
  return (value, fields) => {
    if (typeof value !== 'string') return value;
    const label = language === 'en'
      ? translations.find(dictionary => Object.hasOwn(dictionary, value))?.[value] ?? sharedEnglish[value] ?? value
      : value;
    return fields ? label.replace(/\{(\w+)\}/g, (match, key) => fields[key] ?? match) : label;
  };
}

function localizedUrl(destination, locale) {
  const url = new URL(destination, location.href);
  url.searchParams.set('lang', locale);
  return url.href;
}

export function initializeSiteLanguage(translate) {
  const saved = savedLanguage === language || write(languageKey, language);
  if (saved && supported(requestedLanguage)) {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(history.state, '', url);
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
  if (!saved) {
    for (const link of document.querySelectorAll('a[data-site-nav]')) {
      link.href = localizedUrl(link.href, language);
    }
  }
}
