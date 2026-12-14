const enemy = (name, ru, en = ru) => ({ name, location: [ru, en] });
const skill = (id, route, enemies) => ({ id: `skill-${id}`, route, enemies });

export const skillCopies = [
  { id: 'copy-1', route: 'hq-68-skill', title: ['№1 · лаборатория Shinra', '#1 · Shinra lab'] },
  { id: 'copy-2', route: 'junon-skill', title: ['№2 · Джунон', '#2 · Junon'] },
  { id: 'copy-3', route: 'forgotten-skill', title: ['№3 · Forgotten Capital', '#3 · Forgotten Capital'] },
  { id: 'copy-4', route: 'sage-skill', title: ['№4 · Chocobo Sage', '#4 · Chocobo Sage'] },
];

export const enemySkills = [
  skill('matra-magic', 'learn-matra-magic', [
    enemy('Custom Sweeper', 'Пустоши у Мидгара', 'Wasteland around Midgar'),
    enemy('Bullmotor', 'Corel Prison, кладбище', 'Corel Prison, graveyard'),
    enemy('Death Machine', 'Джунон, коридор к реактору после включения тревоги', 'Junon reactor passage after triggering the alarm'),
  ]),
  skill('l4-suicide', 'learn-l4-suicide', [
    enemy('Mu', 'Равнины возле ранчо чокобо', 'Plains by the Chocobo Farm'),
    enemy('Trickplay', 'Район Bone Village, карта мира', 'Bone Village area, world map'),
  ]),
  skill('chocobuckle', 'learn-chocobuckle', [
    enemy('Chocobo', 'Следы у ранчо (ур. 16, с двумя Levrikon или двумя Elfadunk). Позже — следы у Mideel (ур. 36, с одним Spiral). Mimett или Sylkis Greens, затем L4 Suicide.', 'Tracks by the farm (Lv. 16, with two Levrikons or two Elfadunks). Later, tracks near Mideel (Lv. 36, with a single Spiral). Feed Mimett or Sylkis Greens, then cast L4 Suicide.'),
  ]),
  skill('beta', 'learn-beta', [enemy('Midgar Zolom', 'Болото перед Mythril Mine', 'Marsh before the Mythril Mine')]),
  skill('flame-thrower', 'learn-flame-thrower', [enemy('Ark Dragon', 'Mythril Mine'), enemy('Dragon', 'Mt. Nibel')]),
  skill('aqualung', 'learn-aqualung', [
    enemy('Harpy', 'Следы чокобо к востоку от пустыни Gold Saucer, затем сама пустыня на багги', 'Chocobo tracks east of the Gold Saucer desert, then the desert itself by buggy'),
    enemy('Jenova∙LIFE', 'Forgotten Capital, сюжетный босс', 'Forgotten Capital, story boss'),
    enemy('Serpent', 'Затонувший самолёт Gelnika', 'Sunken Gelnika'),
  ]),
  skill('laser', 'learn-laser', [
    enemy('Death Claw', 'Corel Prison, свалка', 'Corel Prison, junkyard'),
    enemy('Dark Dragon', 'Northern Cave, верхняя часть спуска. Manipulate.', 'Northern Cave, upper descent. Manipulate.'),
  ]),
  skill('big-guard', 'learn-big-guard', [enemy('Beachplug', 'Пляжи Costa del Sol и района Gold Saucer. Manipulate.', 'Costa del Sol and Gold Saucer area beaches. Manipulate.')]),
  skill('white-wind', 'learn-white-wind', [
    enemy('Zemzelett', 'Равнины и пустоши у Джунона и Форта Кондор. Manipulate.', 'Plains and wasteland around Junon and Fort Condor. Manipulate.'),
    enemy('Wind Wing', 'Whirlwind Maze, у барьера или на тропе. Наложите Confuse и дождитесь лечения вашей группы.', 'Whirlwind Maze, wind barrier or trail. Confuse it and wait for it to heal the party.'),
  ]),
  skill('frog-song', 'learn-frog-song', [
    enemy('Touch Me', 'Леса у Гонгаги', 'Forests near Gongaga'),
    enemy('Toxic Frog', 'Temple of the Ancients, лабиринт и комната с часами', 'Temple of the Ancients, maze and clock room'),
    enemy('Christopher', 'Northern Cave, нижние проходы', 'Northern Cave, lower passages'),
  ]),
  skill('death-sentence', 'learn-death-sentence', [
    enemy('Gi Spector', 'Cave of the Gi'), enemy('Sneaky Step', 'Cave of the Gi'),
    enemy('Boundfat', 'Corral Valley, экран с полым стволом после Sleeping Forest', 'Corral Valley, hollow-trunk screen after the Sleeping Forest'),
  ]),
  skill('question', 'learn-question', [
    enemy('Jersey', 'Особняк Shinra в Нибельхейме', 'Shinra Mansion in Nibelheim'),
    enemy('Behemoth', 'Мидгар, подземелья Сектора 8 во время налёта', 'Midgar, Sector 8 underground during the raid'),
  ]),
  skill('trine', 'learn-trine', [
    enemy('Materia Keeper', 'Mt. Nibel, сюжетный босс', 'Mt. Nibel, story boss'),
    enemy('Godo', 'Пагода Wutai, пятый этаж. Единственное окно после получения четвёртого экземпляра.', 'Wutai pagoda, fifth floor. The only opportunity after obtaining copy #4.'),
    enemy('Stilva', 'Gaea’s Cliff, внутренние пещеры. Manipulate. На арене навыки не сохраняются.', 'Gaea’s Cliff, interior caves. Manipulate. The Battle Square encounter cannot teach it.'),
  ]),
  skill('death-force', 'learn-death-force', [enemy('Adamantaimai', 'Пляжи Wutai. Manipulate.', 'Wutai beaches. Manipulate.')]),
  skill('magic-hammer', 'learn-magic-hammer', [enemy('Razor Weed', 'Травянистая местность Wutai. Manipulate.', 'Wutai grassland. Manipulate.')]),
  skill('magic-breath', 'learn-magic-breath', [
    enemy('Stilva', 'Gaea’s Cliff, внутренние пещеры', 'Gaea’s Cliff, interior caves'),
    enemy('Parasite', 'Northern Cave, верхний спуск. Manipulate.', 'Northern Cave, upper descent. Manipulate.'),
  ]),
  skill('bad-breath', 'learn-bad-breath', [enemy('Malboro', 'Gaea’s Cliff, наружные участки. Позже — Northern Cave.', 'Gaea’s Cliff exterior. Later, Northern Cave.')]),
  skill('goblin-punch', 'learn-goblin-punch', [enemy('Goblin', 'Леса Goblin Island, северо-восток карты', 'Forests of Goblin Island, northeast on the world map')]),
  skill('shadow-flare', 'learn-shadow-flare', [
    enemy('Ultimate Weapon', 'Последний бой над Cosmo Canyon. Контратакует бойца, нанёсшего последний удар.', 'Final fight above Cosmo Canyon. Counters the character who lands the killing blow.'),
    enemy('Ruby Weapon', 'Пустыня Corel, скрытый босс', 'Corel Desert, optional superboss'),
    enemy('Dragon Zombie', 'Northern Cave, правый спуск и нижние проходы', 'Northern Cave, right descent and lower passages'),
    enemy('Safer∙Sephiroth', 'Финальный бой; практичнее закрыть навык до финала.', 'Final battle; use an earlier source to record it before the finale.'),
  ]),
  skill('dragon-force', 'learn-dragon-force', [enemy('Dark Dragon', 'Northern Cave, верхний спуск. Manipulate.', 'Northern Cave, upper descent. Manipulate.')]),
  skill('l5-death', 'learn-l5-death', [enemy('Parasite', 'Northern Cave, верхний спуск. Manipulate.', 'Northern Cave, upper descent. Manipulate.')]),
  skill('angel-whisper', 'learn-angel-whisper', [enemy('Pollensalta', 'Northern Cave, правый спуск. Manipulate.', 'Northern Cave, right descent. Manipulate.')]),
  skill('roulette', 'learn-roulette', [enemy('Death Dealer', 'Northern Cave, правый спуск', 'Northern Cave, right descent')]),
  skill('pandoras-box', 'learn-pandoras-box', [enemy('Dragon Zombie', 'Northern Cave, правый спуск и нижние проходы. Использует навык как предсмертную атаку один раз за прохождение.', 'Northern Cave, right descent and lower passages. The final attack is used once per playthrough.')]),
];

const collectible = (id, route, name, ru, en) => ({ id, route, title: [name, name], how: [ru, en] });

export const summons = [
  collectible('summon-choco-mog', 'chocomog', 'Choco/Mog', 'Ответить «Wark» у ограды ранчо чокобо.', 'Answer “Wark” at the Chocobo Farm fence.'),
  collectible('summon-shiva', 'shiva', 'Shiva', 'Получить у Присциллы в Lower Junon.', 'Receive from Priscilla in Lower Junon.'),
  collectible('summon-ifrit', 'cargo', 'Ifrit', 'Подобрать на корабле сразу после Jenova∙BIRTH.', 'Pick up on the Cargo Ship after Jenova∙BIRTH.'),
  collectible('summon-ramuh', 'ramuh', 'Ramuh', 'Подобрать в комнате жокеев до победы в сюжетной гонке.', 'Pick up in the jockey room before winning the story race.'),
  collectible('summon-titan', 'gongaga-loot', 'Titan', 'Осмотреть место, которое исследовала Скарлет у реактора Гонгаги.', 'Inspect Scarlet’s spot at the ruined Gongaga reactor.'),
  collectible('summon-odin', 'odin-vincent', 'Odin', 'Подобрать материю у сейфа после Lost Number.', 'Collect by the safe after defeating Lost Number.'),
  collectible('summon-kjata', 'kujata', 'Kjata (Kujata)', 'Перехватить материю между деревьями Sleeping Forest.', 'Intercept the materia between the trees in the Sleeping Forest.'),
  collectible('summon-leviathan', 'wutai-pagoda', 'Leviathan', 'Победить Godo в пагоде Wutai. Заранее запланировать Trine.', 'Defeat Godo in the Wutai pagoda. Plan for Trine before the fight.'),
  collectible('summon-bahamut', 'bahamut', 'Bahamut', 'Подобрать после Red Dragon до разрушения храма.', 'Pick up after Red Dragon before the temple collapses.'),
  collectible('summon-alexander', 'glacier-treasure', 'Alexander', 'Коснуться горячего источника, затем победить Snow в ледяной пещере.', 'Touch the hot spring, then defeat Snow in the ice cave.'),
  collectible('summon-neo-bahamut', 'whirlwind', 'Neo Bahamut', 'Подобрать на тропе Whirlwind Maze до точки сохранения.', 'Pick up on the Whirlwind Maze trail before the save point.'),
  collectible('summon-phoenix', 'condor-final', 'Phoenix', 'Подобрать у гнезда после финальной защиты форта или раскопать пропущенную материю в Bone Village.', 'Pick up by the nest after the final Fort Condor defense, or excavate it at Bone Village if missed.'),
  collectible('summon-kotr', 'materia-caves', 'Knights of Round', 'Добраться до Round Island на золотом чокобо.', 'Reach Round Island on a gold chocobo.'),
  collectible('summon-hades', 'gelnika-loot', 'Hades', 'Подобрать на нижнем уровне грузового отсека Gelnika.', 'Pick up on the lower level of Gelnika’s cargo hold.'),
  collectible('summon-bahamut-zero', 'huge-lab', 'Bahamut ZERO', 'Осмотреть синюю Huge Materia с двумя предыдущими Bahamut. При провале миссии Huge Materia есть запасной шанс на раскопках.', 'Check the blue Huge Materia with both previous Bahamut summons. A failed Huge Materia mission opens the fallback dig.'),
  collectible('summon-typhon', 'ancient-forest', 'Typoon (Typhon)', 'Подняться на верхушки деревьев Ancient Forest.', 'Reach the treetops in the Ancient Forest.'),
];

export const limits = [
  collectible('limit-cosmo-memory', 'odin-vincent', 'Red XIII · Cosmo Memory', 'Награда за Lost Number в особняке Shinra.', 'Reward for Lost Number in Shinra Mansion.'),
  collectible('limit-great-gospel', 'great-gospel', 'Aeris · Great Gospel', 'Обменять Mythril на руководство из маленького сейфа. Изучить до завершения храма.', 'Trade Mythril for the manual in the small box. Teach it before leaving the temple.'),
  collectible('limit-all-creation', 'wutai-pagoda', 'Yuffie · All Creation', 'Награда за победу над Godo.', 'Reward for defeating Godo.'),
  collectible('limit-omnislash', 'battle-square', 'Cloud · Omnislash', 'Обмен в Battle Square: 51 200 BP до Highwind или 32 000 BP после открытия Gold Saucer на диске 2.', 'Battle Square prize: 51,200 BP before Highwind, or 32,000 BP after the Gold Saucer reopens on Disc 2.'),
  collectible('limit-catastrophe', 'corel-train', 'Barret · Catastrophe', 'Поговорить с женщиной в западном доме North Corel после поезда.', 'Talk to the woman in the western house of North Corel after the train sequence.'),
  collectible('limit-final-heaven', 'final-heaven', 'Tifa · Final Heaven', 'Сыграть тему на пианино Тифы, пока она в отряде, после возвращения Клауда.', 'Play the theme on Tifa’s piano with her in the party after Cloud returns.'),
  collectible('limit-highwind', 'gelnika-loot', 'Cid · Highwind', 'Открыть сундук в грузовом отсеке Gelnika.', 'Open the chest in Gelnika’s cargo hold.'),
  collectible('limit-chaos', 'lucrecia', 'Vincent · Chaos', 'Вернуться в пещеру Лукреции с Винсентом спустя десять боёв.', 'Return to Lucrecia’s cave with Vincent after ten battles.'),
];

export const weapons = [
  collectible('weapon-princess-guard', 'temple-clock', 'Aeris · Princess Guard', 'Храм Древних, проход IV из комнаты с часами.', 'Temple of the Ancients, door IV in the clock room.'),
  collectible('weapon-premium-heart', 'wall-revisit', 'Tifa · Premium Heart', 'Автомат в пустой лавке Wall Market. Нужен ключ от Сектора 5.', 'Machine in the empty Wall Market shop. Requires the Key to Sector 5.'),
  collectible('weapon-conformer', 'gelnika-loot', 'Yuffie · Conformer', 'Исследовательская комната затонувшей Gelnika, верхний левый угол.', 'Research room of the Sunken Gelnika, upper-left corner.'),
  collectible('weapon-death-penalty', 'lucrecia', 'Vincent · Death Penalty', 'Второй визит в пещеру Лукреции с Винсентом.', 'Second visit to Lucrecia’s cave with Vincent.'),
  collectible('weapon-venus-gospel', 'rocket-old-revisit', 'Cid · Venus Gospel', 'Поговорить со стариком в Rocket Town после запуска ракеты.', 'Talk to the old man in Rocket Town after the launch.'),
  collectible('weapon-hp-shout', 'hq-return', 'Cait Sith · HP Shout', 'Шкафчик на 64-м этаже Shinra HQ во время налёта.', 'Floor 64 locker in Shinra HQ during the raid.'),
  collectible('weapon-missing-score', 'sister-ray', 'Barret · Missing Score', 'Сундук на лестнице к Sister Ray, если Баррет в активной группе.', 'Chest on the Sister Ray stairs with Barret in the active party.'),
  collectible('weapon-ultima-weapon', 'ultimate-weapon', 'Cloud · Ultima Weapon', 'Добить Ultimate Weapon над Cosmo Canyon.', 'Defeat Ultimate Weapon above Cosmo Canyon.'),
  collectible('weapon-limited-moon', 'borgen-cosmo', 'Red XIII · Limited Moon', 'Зайти к Бугехагену с Red XIII на диске 3.', 'Visit Bugenhagen with Red XIII on Disc 3.'),
];
