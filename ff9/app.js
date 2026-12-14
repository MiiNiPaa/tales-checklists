import { createTranslator, initializeSiteLanguage, language } from '../site-language.js?v=shared-1';
import { read as stored, write as store, setCheckbox } from '../checklist-storage.js?v=shared-1';
import { bindFilters, byId, categoryFilter, checklistTabs, element as create, normalize, termsFor, pressed, subgoalChecklist } from '../checklist-ui.js?v=shared-1';
import { mountCatalog } from '../checklist-catalog.js?v=shared-1';
import { chapters, categories, sources } from './data.js';
import { blueMagic, chocographs } from './collections.js';
import { chocographSteps, subgoalsFor } from './subgoals.js';
import { activeTimeEvents, viviBranches, viviChoice } from './ate.js';

const english = {
  'Final Fantasy IX — чеклист прохождения': 'Final Fantasy IX — Game Checklist',
  'Хронологический чеклист побочных заданий и пропускаемого контента Final Fantasy IX для PlayStation и ремастера.': 'A chronological side quest and missable-content checklist for Final Fantasy IX on PlayStation and remastered editions.',
  'Хронологический чеклист побочных заданий, секретов и пропускаемого контента.': 'A chronological checklist of side quests, secrets, and missable content.',
  'К чеклисту': 'Skip to checklist',
  'Навигация по прохождению': 'Walkthrough navigation',
  'Чеклист прохождения': 'Game checklist',
  'Общий прогресс': 'Overall progress',
  'Сюжетные этапы': 'Story stages',
  'Источники': 'Sources',
  'Выбор игры': 'Game selection',
  'Редакция игры': 'Game edition',
  'Все редакции': 'All editions',
  'Ремастер': 'Remaster',
  'PlayStation · Ремастер': 'PlayStation · Remaster',
  'Язык': 'Language',
  'Поиск и фильтры': 'Search and filters',
  'Поиск по чеклисту': 'Search the checklist',
  'Квест, предмет или локация': 'Quest, item, or location',
  'Пропускаемое': 'Missable',
  'Не выполнено': 'Incomplete',
  'Категории': 'Categories',
  'Все категории': 'All categories',
  'Чеклисты Final Fantasy IX': 'Final Fantasy IX checklists',
  'Маршрут': 'Route',
  'Синяя магия': 'Blue Magic',
  'Чокографы': 'Chocographs',
  'Сцены ATE': 'Active Time Events',
  'Открыть сценки этого этапа': 'Open this stage’s ATEs',
  'Во вкладке 83 сцены, включая три обучения Могстера и обе ветки Виви. Для Movie Critic в ремастере посмотрите 79 сцен за одно прохождение. Обучения не учитываются, а из двух веток Виви доступна одна.': 'This list contains 83 scenes, including three Mogster tutorials and both Vivi branches. For Movie Critic in the remaster, watch 79 scenes in a single playthrough. The tutorials do not count, and only one Vivi branch is available per playthrough.',
  'Фильтры по категориям': 'Category filters',
  'Сбросить категории': 'Reset categories',
  'Без фильтра': 'No filter',
  'Показать': 'Show',
  'Скрыть': 'Hide',
  'К чеклисту синей магии': 'Open the Blue Magic checklist',
  'К чеклисту чокографов': 'Open the Chocograph checklist',
  'Изучить заклинание можно с любого противника в списке. Используйте Eat ниже 25% HP или Cook в Trance ниже 50% HP.': 'Any listed enemy can teach the spell. Use Eat below 25% HP or Cook in Trance below 50% HP.',
  'Отмечайте карту и сокровище отдельно. Чтобы найти тайник, выберите нужный чокограф в меню игры.': 'Track each map and treasure separately. Select the Chocograph in the game menu before looking for its cache.',
  'Заклинание, противник или локация': 'Spell, enemy, or location',
  'Чокограф, место или награда': 'Chocograph, location, or reward',
  'Самое раннее получение': 'Earliest opportunity',
  'Противники и места встреч': 'Enemies and encounter locations',
  'Где выкопать карту': 'Where to dig up the map',
  'Где открыть сокровище': 'Where to open the treasure',
  'Способность для тайника': 'Ability for the treasure',
  'Награда': 'Reward',
  'Можно пропустить': 'Missable',
  'Для отметок и фильтров нужен JavaScript.': 'Enable JavaScript to check items and use filters.',
  'По этим фильтрам ничего не найдено.': 'No items match these filters.',
  'Сбросить фильтры': 'Reset filters',
  'Отметки хранятся в этом браузере. В названиях этапов и описаниях есть сюжетные спойлеры.': 'Progress is stored in this browser. Chapter titles and descriptions contain story spoilers.',
};
const t = createTranslator(english);
const localized = values => values[language === 'en' ? 1 : 0];
initializeSiteLanguage(t);

const search = byId('search');
const version = byId('version');
const missable = byId('missable');
const unfinished = byId('unfinished');
const mobile = matchMedia('(max-width: 790px)');
const checkPrefix = 'ff9:check:';
const editionKey = 'ff9:edition';
const typeKey = 'ff9:types';
const checked = new Map();
const inherited = new Map();
const entrySteps = new Map(chapters.flatMap(chapter => chapter.entries.map(entry => [entry.id, subgoalsFor(entry.id)])));
const chapterViews = new Map();
const discViews = new Map();
const catalogViews = [];
let forcedEntry = '';
function keysFor(step) {
  return step.ids ?? [step.id];
}

for (const [id, steps] of entrySteps) {
  if (steps.length === 0 || stored(checkPrefix + id) !== '1') continue;
  for (const key of steps.flatMap(keysFor)) inherited.set(key, true);
}

function isChecked(id) {
  if (id === viviChoice && viviBranches.some(isChecked)) return true;
  if (!checked.has(id)) {
    const value = stored(checkPrefix + id);
    checked.set(id, value === null ? inherited.has(id) : value === '1');
  }
  return checked.get(id);
}

function writeChecks(ids, value) {
  const focused = document.activeElement?.closest('.entry');
  const panel = focused?.closest('[role=tabpanel]');
  const updates = new Map(ids.map(id => [id, value]));
  if (viviBranches.some(id => updates.has(id))) updates.set(viviChoice, false);
  else if (updates.has(viviChoice)) {
    if (!value) for (const id of viviBranches) updates.set(id, false);
    else if (viviBranches.some(isChecked)) updates.delete(viviChoice);
  }
  let saved = true;
  for (const [id, done] of updates) {
    checked.set(id, done);
    if (!store(checkPrefix + id, done ? '1' : inherited.has(id) ? '0' : null)) saved = false;
  }
  if (!saved) showStorageError();
  refresh();
  if (focused?.hidden) {
    const next = [...focused.parentElement.children].find(item => !item.hidden);
    (next?.querySelector('input') || panel?.querySelector('input[type=search]'))?.focus();
  }
  return saved;
}

function renderCheck(input, ids) {
  const done = ids.filter(isChecked).length;
  setCheckbox(input, done, ids.length);
}

function sourceLink(key) {
  const [name, url] = sources[key];
  const link = create('a', 'entry-source', localized(name));
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function configureCheck(box, id, title) {
  box.type = 'checkbox';
  box.id = 'item-' + id;
  const label = create('label', 'entry-title', title);
  label.htmlFor = box.id;
  return label;
}

function makeSubgoals(steps, parentId) {
  return subgoalChecklist(steps.map(step => ({ keys: keysFor(step), title: localized(step.title) })), {
    titleId: parentId, isChecked, change: writeChecks,
    countLabel: (done, total) => t('{done}/{total} подцелей', { done, total }),
  });
}

function createEntry(entry) {
  const element = create('li', 'entry');
  element.id = 'route-entry-' + entry.id;
  const checkbox = create('input');
  const steps = entrySteps.get(entry.id);
  const ids = steps.length ? steps.flatMap(keysFor) : [entry.id];
  const info = create('div');
  const label = configureCheck(checkbox, entry.id, localized(entry.title));
  label.id = 'title-' + entry.id;
  const meta = create('div', 'meta');
  meta.append(create('span', 'tag', localized(categories[entry.category])));
  if (entry.deadline[0]) meta.append(create('span', 'tag missable', t('Можно пропустить')));
  if (entry.version) meta.append(create('span', 'tag version', t('Ремастер')));
  meta.append(create('span', 'tag', entry.location));
  info.append(label, meta, create('p', '', localized(entry.description)));
  if (entry.deadline[0]) info.append(create('p', 'deadline', localized(entry.deadline)));
  info.append(sourceLink(entry.source));
  if (entry.category === 'ate') {
    const targetId = steps[0]?.id ?? entry.id;
    const link = create('a', 'catalog-link', t('Открыть сценки этого этапа'));
    link.href = '#ate-' + targetId;
    info.append(link);
  }
  const target = ['marsh-blue', 'end-blue'].includes(entry.id) ? 'blue-magic'
    : ['choco-open', 'choco-reef', 'ship-lagoon', 'choco-deep', 'choco-air', 'end-cgraphs'].includes(entry.id) ? 'chocographs' : '';
  if (target) {
    const link = create('a', 'catalog-link', t(target === 'blue-magic' ? 'К чеклисту синей магии' : 'К чеклисту чокографов'));
    link.href = '#' + target;
    link.addEventListener('click', () => {
      showTab(target);
      document.querySelector(`[role=tab][aria-controls="${target}"]`).focus();
    });
    info.append(link);
  }
  const subgoals = steps.length ? makeSubgoals(steps, label.id) : null;
  if (subgoals) info.append(subgoals.details);
  element.append(checkbox, info);
  const subgoalText = normalize(steps.flatMap(step => step.title).join(' '));
  const haystack = normalize([entry.location, ...entry.title, ...entry.description,
    ...entry.deadline, ...categories[entry.category], subgoalText].join(' '));
  checkbox.addEventListener('change', () => {
    writeChecks(ids, checkbox.checked);
  });
  return { element, checkbox, entry, haystack, subgoals, subgoalText, ids };
}

function createDisc(disc) {
  const title = language === 'en' ? 'Disc ' + disc : 'Диск ' + disc;
  const heading = create('h2', 'disc-title', title);
  const navHeading = create('strong', 'disc-nav', title);
  byId('chapters').append(heading);
  byId('chapter-nav').append(navHeading);
  const view = { heading, navHeading, chapters: [] };
  discViews.set(disc, view);
  return view;
}

function createChapter(chapter, index) {
  const disc = discViews.get(chapter.disc) ?? createDisc(chapter.disc);
  const section = create('details', 'chapter');
  section.id = chapter.id;
  section.open = index === 0;
  const heading = create('summary');
  const title = localized(chapter.title);
  const count = create('span', 'chapter-count');
  heading.append(create('span', 'chapter-number', String(index + 1).padStart(2, '0')),
    create('strong', 'chapter-title', title), count);
  const entries = chapter.entries.map(createEntry);
  const items = create('ul', 'items');
  items.append(...entries.map(row => row.element));
  section.append(heading, create('p', 'chapter-note', localized(chapter.note)), items);
  byId('chapters').append(section);
  const link = create('a', '', title);
  link.href = '#' + chapter.id;
  const navCount = create('small');
  link.append(navCount);
  link.addEventListener('click', () => {
    showTab('route');
    section.open = true;
    if (mobile.matches) byId('navigation').open = false;
  });
  byId('chapter-nav').append(link);
  const view = { section, entries, count, navCount, link };
  disc.chapters.push(view);
  chapterViews.set(chapter.id, view);
}

function summaryCount(done, total) {
  return language === 'en' ? `${done} of ${total} checked` : `${done} из ${total} отмечено`;
}

function catalogField(label, content) {
  const field = create('p', 'catalog-field');
  field.append(create('strong', '', t(label)), ' · ' + content);
  return field;
}

function createCatalogItem(item, spells) {
  const element = create('li', 'entry');
  const checkbox = create('input');
  const title = spells ? item.title : `#${item.number} ${item.title}`;
  const label = configureCheck(checkbox, item.id, title);
  label.id = 'title-' + item.id;
  const info = create('div');
  info.append(label);
  let details;
  let subgoals;
  let searchable;
  let ids = [item.id];
  if (spells) {
    info.append(catalogField('Самое раннее получение', localized(item.earliest) + ' · ' + item.first));
    details = create('details');
    const summary = create('summary', '', t('Противники и места встреч'));
    summary.setAttribute('aria-describedby', label.id);
    const list = create('ul', 'enemy-list');
    for (const [enemy, place, ru, en] of item.enemies) {
      const row = create('li');
      const note = ru ? ' · ' + localized([ru, en]) : '';
      row.append(create('strong', '', enemy), create('span', '', place + note));
      list.append(row);
    }
    details.append(summary, list);
    info.append(details);
    searchable = [...item.earliest, item.first, ...item.enemies.flat()];
  } else {
    info.append(catalogField('Где выкопать карту', localized(item.dig)),
      catalogField('Где открыть сокровище', localized(item.spot)),
      catalogField('Способность для тайника', item.ability), catalogField('Награда', item.reward));
    const steps = chocographSteps(item);
    ids = steps.flatMap(keysFor);
    subgoals = makeSubgoals(steps, label.id);
    info.append(subgoals.details);
    searchable = [...item.dig, ...item.spot, item.ability, item.reward];
  }
  checkbox.addEventListener('change', () => writeChecks(ids, checkbox.checked));
  element.append(checkbox, info);
  return { element, checkbox, ids, details, subgoals, haystack: normalize([title, ...searchable].join(' ')) };
}

function makeCatalog({ id, title, intro, placeholder, list, source, secondSource, spells }) {
  const panel = byId(id);
  const input = create('input');
  input.type = 'search';
  input.placeholder = t(placeholder);
  input.setAttribute('aria-label', t(placeholder));
  const searchLabel = create('label', 'search');
  searchLabel.append(input);
  const unfinished = create('button', 'chip', t('Не выполнено'));
  unfinished.type = 'button';
  const fields = create('div', 'fields');
  fields.append(searchLabel, unfinished);
  const count = create('p', 'summary-line');
  count.setAttribute('aria-live', 'polite');
  const empty = create('p', 'empty', t('По этим фильтрам ничего не найдено.'));
  const items = create('ul', 'items catalog-list');
  const entries = list.map(item => createCatalogItem(item, spells));
  items.append(...entries.map(row => row.element));
  const refs = create('div', 'catalog-sources');
  refs.append(sourceLink(source), sourceLink(secondSource));
  panel.append(create('h2', '', t(title)), create('p', 'catalog-intro', t(intro)), fields, count, items, empty, refs);
  const view = { input, unfinished, count, empty, entries };
  bindFilters(`ff9:filters:${id}`, {
    search: input, toggles: { unfinished }, onChange: () => refreshCatalog(view, true), onError: showStorageError,
  });
  catalogViews.push(view);
}

function refreshCatalog({ input, unfinished, count, empty, entries }, reveal = false) {
  const terms = termsFor(input.value);
  let done = 0;
  let shown = 0;
  for (const { element, checkbox, ids, details, subgoals, haystack } of entries) {
    renderCheck(checkbox, ids);
    subgoals?.refresh();
    if (checkbox.checked) done++;
    const matches = terms.every(term => haystack.includes(term))
      && (!checkbox.checked || !pressed(unfinished));
    if (details && reveal && terms.length && matches) details.open = true;
    element.hidden = !matches;
    if (matches) shown++;
  }
  count.textContent = summaryCount(done, entries.length);
  empty.hidden = shown > 0;
}

function refresh(reveal = false) {
  const terms = termsFor(search.value);
  const filtering = terms.length || pressed(missable) || pressed(unfinished) || categoriesFilter.active;
  let done = 0;
  let total = 0;
  let shown = 0;
  for (const { section, entries, count, navCount, link } of chapterViews.values()) {
    let chapterShown = 0;
    let chapterTotal = 0;
    let chapterDone = 0;
    for (const { element, checkbox, entry, haystack, subgoals, subgoalText, ids } of entries) {
      renderCheck(checkbox, ids);
      subgoals?.refresh();
      const allowed = version.value !== 'ps1' || !entry.version;
      if (allowed) {
        chapterTotal++;
        if (checkbox.checked) chapterDone++;
      }
      const matches = allowed && (entry.id === forcedEntry || ((!pressed(missable) || entry.deadline[0])
        && (!pressed(unfinished) || !checkbox.checked) && categoriesFilter.matches(entry.category)
        && terms.every(term => haystack.includes(term))));
      element.hidden = !matches;
      if (reveal && matches && subgoals && terms.length && terms.every(term => subgoalText.includes(term))) {
        subgoals.details.open = true;
      }
      if (matches) chapterShown++;
    }
    section.hidden = link.hidden = chapterShown === 0;
    if (reveal && filtering && chapterShown) section.open = true;
    count.textContent = navCount.textContent = chapterDone + ' / ' + chapterTotal;
    done += chapterDone;
    total += chapterTotal;
    shown += chapterShown;
  }
  for (const { heading, navHeading, chapters: views } of discViews.values()) {
    heading.hidden = navHeading.hidden = views.every(view => view.section.hidden);
  }
  byId('progress').max = total || 1;
  byId('progress').value = done;
  byId('percent').textContent = Math.round(total ? done / total * 100 : 0) + '%';
  byId('total').textContent = summaryCount(done, total);
  byId('status').textContent = language === 'en' ? `Showing ${shown} of ${total}` : `Показано ${shown} из ${total}`;
  byId('empty').hidden = shown !== 0;
  for (const catalog of catalogViews) refreshCatalog(catalog);
  ateCatalog.render();
}

const { show: showTab } = checklistTabs(document.querySelector('.checklist-tabs'));
function followHash() {
  const hash = location.hash.slice(1);
  const ateHash = hash.startsWith('ate-') ? hash : '';
  showTab(ateHash ? 'ate' : hash);
  ateCatalog.follow(ateHash);
  forcedEntry = hash.startsWith('route-entry-') ? hash.slice('route-entry-'.length) : '';
  refresh();
  const entry = forcedEntry ? byId(hash) : null;
  const current = chapterViews.get(hash) ?? chapterViews.get(entry?.closest('.chapter')?.id);
  if (current && !current.section.hidden) current.section.open = true;
  if (entry) requestAnimationFrame(() => entry.scrollIntoView({ block: 'start' }));
  for (const view of chapterViews.values()) {
    if (view === current) view.link.setAttribute('aria-current', 'location');
    else view.link.removeAttribute('aria-current');
  }
}

const edition = stored(editionKey);
version.value = ['ps1', 'remaster'].includes(edition) ? edition : 'all';
chapters.forEach(createChapter);
function applyFilters() {
  forcedEntry = '';
  refresh(true);
}

function showStorageError() {
  byId('storage-error').hidden = false;
}

const categoriesFilter = categoryFilter(typeKey, Object.fromEntries(Object.entries(categories).map(([id, title]) => [id, localized(title)])), {
  t, onChange: applyFilters, onError: showStorageError,
});
const routeFilters = bindFilters('ff9:filters:route', {
  search, toggles: { missable, unfinished }, onChange: applyFilters, onError: showStorageError,
});
const ateCatalog = mountCatalog(byId('ate'), {
  game: 'ff9', t, isChecked, heading: 'Сцены ATE',
  introText: 'Во вкладке 83 сцены, включая три обучения Могстера и обе ветки Виви. Для Movie Critic в ремастере посмотрите 79 сцен за одно прохождение. Обучения не учитываются, а из двух веток Виви доступна одна.',
  getRows: () => activeTimeEvents(localized),
  onChange: ({ id }, done) => writeChecks([id], done),
});
makeCatalog({
  id: 'blue-magic', title: 'Синяя магия', spells: true, list: blueMagic,
  intro: 'Изучить заклинание можно с любого противника в списке. Используйте Eat ниже 25% HP или Cook в Trance ниже 50% HP.',
  placeholder: 'Заклинание, противник или локация', source: 'blueRoster', secondSource: 'blueEarly',
});
makeCatalog({
  id: 'chocographs', title: 'Чокографы', list: chocographs,
  intro: 'Отмечайте карту и сокровище отдельно. Чтобы найти тайник, выберите нужный чокограф в меню игры.',
  placeholder: 'Чокограф, место или награда', source: 'choco', secondSource: 'chocoSites',
});
Object.keys(sources).forEach(key => byId('source-links').append(sourceLink(key)));
if (mobile.matches) byId('navigation').open = false;
version.addEventListener('change', () => {
  if (!store(editionKey, version.value)) showStorageError();
  refresh(true);
});
byId('clear').addEventListener('click', () => {
  routeFilters.reset();
  categoriesFilter.clear();
  search.focus();
});
addEventListener('hashchange', followHash);
addEventListener('storage', event => {
  if (event.key === null || event.key === editionKey) {
    version.value = ['ps1', 'remaster'].includes(event.newValue) ? event.newValue : 'all';
  }
  if (event.key === null) {
    checked.clear();
    inherited.clear();
  } else if (event.key.startsWith(checkPrefix)) {
    checked.delete(event.key.slice(checkPrefix.length));
  } else if (event.key !== editionKey) {
    return;
  }
  refresh();
});
refresh(true);
followHash();
