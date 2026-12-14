import { readObject, setCheckbox, write } from './checklist-storage.js?v=shared-1';

export const byId = id => document.getElementById(id);
export const normalize = value => value.toLowerCase().replaceAll('ё', 'е').replace(/[’‘]/g, "'");
export const termsFor = value => normalize(value).trim().split(/\s+/).filter(Boolean);
export const pressed = button => button.getAttribute('aria-pressed') === 'true';
export const press = (button, active) => button.setAttribute('aria-pressed', String(active));

export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function bindFilters(key, { search, toggles, selects = {}, onChange, onError }) {
  const entries = Object.entries(toggles);
  const choices = Object.entries(selects);
  function restore() {
    const state = readObject(key);
    search.value = typeof state.query === 'string' ? state.query : '';
    for (const [name, button] of entries) press(button, state[name] === true);
    for (const [name, select] of choices) {
      select.selectedIndex = 0;
      if ([...select.options].some(option => option.value === state[name])) select.value = state[name];
    }
  }
  function save() {
    const state = { query: search.value };
    for (const [name, button] of entries) state[name] = pressed(button);
    for (const [name, select] of choices) state[name] = select.value;
    if (!write(key, JSON.stringify(state))) onError?.();
    onChange();
  }
  restore();
  search.addEventListener('input', save);
  for (const [, select] of choices) select.addEventListener('change', save);
  for (const [, button] of entries) button.addEventListener('click', () => {
    press(button, !pressed(button));
    save();
  });
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== key) return;
    restore();
    onChange();
  });
  return {
    reset() {
      search.value = '';
      for (const [, button] of entries) press(button, false);
      for (const [, select] of choices) select.selectedIndex = 0;
      save();
    },
  };
}

export function categoryFilter(key, categories, { t, onChange, onError, panel = byId('type-filter') }) {
  const modes = new Map();
  const controls = new Map();
  const reset = panel.querySelector('button');
  const summary = panel.querySelector('summary');
  const status = summary.querySelector('span');
  const options = panel.querySelector('.type-options');
  let hasIncludes = false;

  function render() {
    const includes = [...modes.values()].filter(mode => mode === 'include').length;
    const excludes = modes.size - includes;
    hasIncludes = includes > 0;
    status.textContent = [includes && `${t('Показать')} ${includes}`, excludes && `${t('Скрыть')} ${excludes}`]
      .filter(Boolean).join(' · ') || t('Все категории');
    reset.disabled = modes.size === 0;
    for (const [id, control] of controls) control.value = modes.get(id) || '';
  }

  function save() {
    if (!write(key, JSON.stringify(Object.fromEntries(modes)))) onError?.();
    render();
    onChange();
  }

  function restore() {
    modes.clear();
    const stored = readObject(key);
    for (const id of controls.keys()) {
      if (stored[id] === 'include' || stored[id] === 'exclude') modes.set(id, stored[id]);
    }
    render();
  }

  for (const [id, name] of Object.entries(categories)) {
    const label = element('label', 'type-option');
    const control = element('select');
    control.dataset.category = id;
    control.add(new Option(t('Без фильтра'), ''));
    control.add(new Option(t('Показать'), 'include'));
    control.add(new Option(t('Скрыть'), 'exclude'));
    control.addEventListener('change', () => {
      if (control.value) modes.set(id, control.value);
      else modes.delete(id);
      save();
    });
    controls.set(id, control);
    label.append(element('span', '', name), control);
    options.append(label);
  }
  restore();
  function clear() {
    modes.clear();
    save();
  }
  reset.addEventListener('click', () => {
    clear();
    summary.focus();
  });
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== key) return;
    restore();
    onChange();
  });
  return {
    clear,
    get active() { return modes.size > 0; },
    includes: id => modes.get(id) === 'include',
    matches(id) { return modes.get(id) !== 'exclude' && (!hasIncludes || modes.get(id) === 'include'); },
  };
}

export function checklistTabs(tablist) {
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  const panels = tabs.map(tab => tab.getAttribute('aria-controls'));
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: tabs.length - 1 - index };
    if (index < 0 || (event.key !== ' ' && !Object.hasOwn(offsets, event.key))) return;
    event.preventDefault();
    const tab = tabs[(index + (offsets[event.key] ?? 0) + tabs.length) % tabs.length];
    tab.focus();
    tab.click();
  });
  return {
    show(destination) {
      const target = panels.includes(destination) ? destination : panels[0];
      tabs.forEach((tab, index) => {
        const selected = panels[index] === target;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        byId(panels[index]).hidden = !selected;
      });
    },
  };
}

export function subgoalChecklist(steps, { titleId, countLabel, isChecked, change }) {
  const details = element('details', 'item-subgoals');
  const summary = element('summary', 'subgoals-summary');
  summary.setAttribute('aria-describedby', titleId);
  const list = element('ul', 'subgoal-list');
  const rows = steps.map(({ keys, title }) => {
    const li = element('li');
    const label = element('label', 'subgoal-label');
    const input = element('input');
    input.type = 'checkbox';
    input.addEventListener('change', () => change(keys, input.checked));
    label.append(input, element('span', '', title));
    li.append(label);
    list.append(li);
    return { input, keys };
  });
  details.append(summary, list);
  return {
    details,
    refresh() {
      let done = 0;
      for (const { input, keys } of rows) {
        setCheckbox(input, keys.filter(isChecked).length, keys.length);
        if (input.checked) done++;
      }
      summary.textContent = countLabel(done, rows.length);
    },
  };
}
