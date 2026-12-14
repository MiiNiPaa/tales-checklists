import { initializeSiteLanguage } from './site-language.js?v=header-1';

const english = {
  'Чеклисты серии Tales': 'Tales Series Checklists',
  'Чеклисты побочных заданий, коллекций и пропускаемого контента для Tales of Eternia и Tales of the Abyss.': 'Side quest, collection, and missable-content checklists for Tales of Eternia and Tales of the Abyss.',
  'Чеклисты игр': 'Game checklists',
  'Язык': 'Language',
};

initializeSiteLanguage(text => english[text] ?? text);
