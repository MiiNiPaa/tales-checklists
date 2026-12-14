import { chapters, categories, sources } from './data.js';
import { readEdition, readProgress, saveEdition, saveProgress } from './progress.js?v=header-1';
import { skits } from './skits.js';
import { initializeLanguage, language, t } from './i18n.js?v=header-1';

initializeLanguage();

const byId = id => document.getElementById(id);
for (const [number, phase, name, location, url, condition, cutoff, portable] of skits) {
  const chapter = chapters.find(candidate => candidate.id === phase);
  chapter.entries.push({
    id: 'sk' + number, title: t('Скит №{number} · {name}', { number, name: t(name) }), originalTitle: name, category: 'skit', location,
    description: condition || (url ? 'Проверьте появление подсказки в этой локации во время сюжетного этапа.' : 'Условия вне сюжета приведены в указателе скитов.'),
    missable: Boolean(url), cutoff: Boolean(cutoff), portable: Boolean(portable),
    deadline: cutoff ? 'Условие нужно выполнить до завершения указанного этапа.' : '',
    url: url || sources.skitIndex.url + '#:~:text=' + number
  });
}
const allEntries = chapters.flatMap(chapter => chapter.entries);
const validIds = new Set(allEntries.map(entry => entry.id));
const completed = readProgress(document.cookie, validIds);
const chapterViews = new Map();
const filters = { missable: false, unfinished: false };
const search = byId('search');
const version = byId('version');
version.value = readEdition(document);
const category = byId('category');
const filterButtons = [...document.querySelectorAll('[data-toggle]')];
const normalize = value => value.toLocaleLowerCase(language).replaceAll('ё', 'е');
const supportsVersion = entry => version.value === 'all' || !entry.version || entry.version === version.value;

function create(tagName, className, content) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (content) element.textContent = t(content);
  return element;
}

function sourceLink(key) {
  const source = sources[key];
  const link = create('a', 'entry-source', source.name);
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function createEntry(entry) {
  const element = create('li', 'entry');
  const checkbox = create('input');
  checkbox.type = 'checkbox';
  checkbox.id = 'item-' + entry.id;
  checkbox.checked = completed.has(entry.id);
  const info = create('div');
  const label = create('label', 'entry-title', entry.title);
  label.htmlFor = checkbox.id;
  const meta = create('div', 'meta');
  meta.append(create('span', 'tag', categories[entry.category]));
  if (entry.missable && entry.category !== 'skit') meta.append(create('span', 'tag missable', 'Можно пропустить'));
  if (entry.cutoff) meta.append(create('span', 'tag missable', 'Срок условия'));
  if (entry.ng) meta.append(create('span', 'tag version', 'New Game+'));
  if (entry.version) meta.append(create('span', 'tag version', entry.version === 'ps2' ? 'PS2' : '3DS'));
  if (entry.portable) meta.append(create('span', 'tag version', 'PS2 · через просмотрщик'));
  if (entry.location) meta.append(create('span', 'tag', entry.location));
  info.append(label, meta, create('p', '', entry.description));
  if (entry.deadline) info.append(create('p', 'deadline', entry.deadline));
  if (entry.source) info.append(sourceLink(entry.source));
  if (entry.url) {
    const link = sourceLink('skitIndex');
    link.href = entry.url;
    link.textContent = t('Условие в указателе');
    info.append(link);
  }
  element.append(checkbox, info);
  const fields = [entry.title, entry.originalTitle, entry.location, entry.description, entry.deadline, categories[entry.category]];
  const haystack = normalize([...fields, ...fields.map(field => t(field))].join(' '));
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) completed.add(entry.id);
    else completed.delete(entry.id);
    byId('cookie-error').hidden = saveProgress(document, completed, location.protocol === 'https:', entry.id);
    refresh();
    if (element.hidden) {
      const next = [...element.parentElement.children].find(row => !row.hidden)?.querySelector('input');
      const fallback = [...chapterViews.values()].find(view => !view.section.hidden)?.section.querySelector('summary');
      (next || fallback || search).focus();
    }
  });
  return { element, entry, haystack };
}

function createChapter(chapter, index) {
  const section = create('details', 'chapter');
  section.id = chapter.id;
  section.open = index === 0;
  const heading = create('summary');
  const title = create('strong', 'chapter-title', chapter.title);
  const progress = create('span', 'chapter-count');
  heading.append(create('span', 'chapter-number', String(index + 1).padStart(2, '0')), title, progress);
  const items = create('ul', 'items');
  const entries = chapter.entries.map(createEntry);
  items.append(...entries.filter(row => row.entry.category !== 'skit').map(row => row.element));
  section.append(heading, create('p', 'chapter-note', chapter.note));
  if (items.childElementCount) section.append(items);
  const skitEntries = entries.filter(row => row.entry.category === 'skit');
  const skitGroup = create('details', 'skit-group');
  const skitCount = create('span', 'chapter-count');
  if (skitEntries.length) {
    const title = create('summary', '', 'Скиты');
    title.append(skitCount);
    const skitItems = create('ul', 'items');
    skitItems.append(...skitEntries.map(row => row.element));
    skitGroup.append(title, skitItems);
    section.append(skitGroup);
  }
  byId('chapters').append(section);

  const link = create('a', '', chapter.title);
  link.href = '#' + chapter.id;
  const navCount = create('small');
  link.append(navCount);
  link.addEventListener('click', () => {
    section.open = true;
    if (matchMedia('(max-width: 790px)').matches) byId('navigation').open = false;
  });
  byId('chapter-nav').append(link);
  chapterViews.set(chapter.id, { section, entries, progress, navCount, link, skitGroup, skitCount });
}

function refresh({ reveal = false } = {}) {
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const active = terms.length || filters.missable || filters.unfinished || category.value !== 'all';
  let shown = 0;
  let total = 0;
  let done = 0;
  for (const { section, entries, progress, navCount, link, skitGroup, skitCount } of chapterViews.values()) {
    let sectionShown = 0;
    let sectionTotal = 0;
    let sectionDone = 0;
    let skitsShown = 0;
    for (const { element, entry, haystack } of entries) {
      const allowed = supportsVersion(entry);
      const checked = completed.has(entry.id);
      if (allowed) sectionTotal++;
      if (allowed && checked) sectionDone++;
      const matches = allowed && (!filters.missable || entry.missable)
        && (!filters.unfinished || !checked) && (category.value === 'all' || entry.category === category.value)
        && terms.every(term => haystack.includes(term));
      element.hidden = !matches;
      if (matches) sectionShown++;
      if (matches && entry.category === 'skit') skitsShown++;
    }
    section.hidden = link.hidden = sectionShown === 0;
    if (reveal && active && sectionShown) section.open = true;
    skitCount.textContent = String(skitsShown);
    skitGroup.hidden = skitsShown === 0;
    if (reveal && skitsShown && (terms.length || category.value === 'skit')) skitGroup.open = true;
    progress.textContent = navCount.textContent = sectionDone + ' / ' + sectionTotal;
    shown += sectionShown;
    total += sectionTotal;
    done += sectionDone;
  }
  byId('progress').max = total || 1;
  byId('progress').value = done;
  byId('percent').textContent = (total ? Math.round(done / total * 100) : 0) + '%';
  byId('total').textContent = t('{done} из {total} отметок', { done, total });
  byId('status').textContent = t('Показано {shown} из {total}', { shown, total });
  byId('empty').hidden = shown !== 0;
}

function followHash() {
  const chapter = chapterViews.get(location.hash.slice(1));
  if (chapter && !chapter.section.hidden) chapter.section.open = true;
  for (const view of chapterViews.values()) {
    if (view === chapter) view.link.setAttribute('aria-current', 'location');
    else view.link.removeAttribute('aria-current');
  }
}

chapters.forEach(createChapter);
Object.entries(categories).forEach(([id, name]) => category.add(new Option(t(name), id)));
Object.keys(sources).forEach(key => byId('source-links').append(sourceLink(key)));
if (matchMedia('(max-width: 790px)').matches) byId('navigation').open = false;
search.addEventListener('input', () => refresh({ reveal: true }));
version.addEventListener('change', () => {
  byId('edition-cookie-error').hidden = saveEdition(document, version.value, location.protocol === 'https:');
  refresh({ reveal: true });
});
category.addEventListener('change', () => refresh({ reveal: true }));
filterButtons.forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.toggle;
  filters[key] = !filters[key];
  button.setAttribute('aria-pressed', String(filters[key]));
  refresh({ reveal: true });
}));
byId('clear').addEventListener('click', () => {
  search.value = '';
  category.value = 'all';
  filterButtons.forEach(button => {
    filters[button.dataset.toggle] = false;
    button.setAttribute('aria-pressed', 'false');
  });
  refresh();
  search.focus();
});
addEventListener('hashchange', followHash);
refresh();
followHash();
