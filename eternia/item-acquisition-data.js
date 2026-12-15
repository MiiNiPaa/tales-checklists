// Collector's Book IDs, followed by locations, shops, and Rune Bottle ingredients.
// Location and shop facts cross-checked against the guides linked in book-catalog.js.
export const itemAcquisition = [
  [1, ["Sylph Cavern"]], // Arc Wind
  [2, ["Sylph Cavern"]], // Assault Dagger
  [3, ["Max (starting equipment)"]], // Assault Shot
  [4, [], ["Imen"]], // Bardis
  [5, ["Forest of Temptation"]], // Bastard Sword
  [6, ["Nostos Cave"]], // Battle Axe
  [7, ["Mt. Celsius"], ["Tinnsia"]], // Battle Pick
  [8, ["Gnome's Mine"]], // Bear Claw
  [9, ["Balir Castle","Ruins of Volt"]], // Big Bag
  [10, ["First-class ferry (Inferia–Barole)"], ["Inferia City","Barole"]], // Bird Whistle
  [12, ["Nostos Cave"]], // Chain Arms
  [13, ["Chat (starting equipment)"]], // Chat Bag
  [15, ["First-class ferry (Inferia–Barole)"], ["Inferia City","Chambard"]], // Crescent Axe
  [16, [], ["Jini (auction house)"]], // Crystal Dagger
  [17, ["Tower of Radiance"]], // Crystal Rod
  [18, [], ["Peruti"]], // Crystal Shell
  [19, [], ["Chambard"]], // Dao Blade
  [21, [], ["Peruti"]], // Demon Javelin
  [22, [], ["Peruti"]], // Destroyer
  [23, ["Regulus Knoll"]], // Diamond Fist
  [24, ["Balir Castle"]], // Dragger Lance
  [25, [], ["Tinnsia"]], // Dragon Fang
  [26, ["Balir Castle"]], // Dragon Vein
  [29, ["Shizel Castle"]], // Eternia Melody
  [30, ["Ruins of Volt (story)"]], // Excalibur
  [32, ["Regulus Knoll"]], // Flame Spear
  [33, ["Aifread's Cavern","Aifread's Hidden Hideout"]], // Flame Sword
  [34, ["Shadow Cavern"]], // Flare Arms
  [35, [], ["Regulus Dojo","Mintche"]], // Francesca
  [36, ["Nereid's Labyrinth"]], // Gaia Cleaver
  [37, [], ["Chambard"]], // Gem Rod
  [38, ["Chat's Hut (basement)"]], // Ghost Shell
  [39, [], ["Imen (after the attack)","Imen"]], // Gladius
  [40, ["Gnome's Mine"]], // Gnome Pick
  [41, [], ["Tinnsia (Shileska Hideout)"]], // Grand Magnum
  [42, [], ["Luishka Station"]], // Great Sword
  [43, ["Nereid's Labyrinth"]], // Gungnir
  [44, [], ["Chambard"]], // Halberd
  [45, ["Starting equipment"]], // Hand Axe
  [46, ["Inferia City"], ["Inferia City"]], // Heavy Grave
  [47, [], ["Jini (auction house)"]], // Hero Cane
  [48, ["Ruins of Volt"]], // Holy Staff
  [49, ["Undine Stream"]], // Hydra Dagger
  [51, [], ["Tinnsia (Shileska Hideout)"]], // Impulse Cannon
  [52, ["Forest of Temptation"]], // Iron Arms
  [54, [], ["Tinnsia"]], // Katar
  [55, ["Morle Backwoods"], ["Barole"]], // Knight Saber
  [56, ["Imen sidequest, disc 3"]], // Last Fencer
  [57, ["Starting equipment"]], // Leather Arms
  [58, [], ["Mintche"]], // Long Spear
  [59, [], ["Mintche","Rasheans"]], // Long Sword
  [60, ["Shizel Castle"]], // Luck Bag
  [61, [], ["Barole"]], // Mace
  [62, [], ["Tinnsia (Shileska Hideout)"]], // Mega Launcher
  [63, [], ["Luishka Station"]], // Memory Whistle
  [65, ["Shizel Castle"]], // Mystic Sword
  [66, ["Balir Castle"]], // Mythril Arms
  [67, ["Sylph Cavern"], ["Barole"]], // Needle Glove
  [69, ["Inferia, underwater, 142, 1"]], // Ninja Sword
  [70, ["Gnome's Mine"]], // Ogre Lance
  [71, [], ["Tinnsia"]], // Ogre Sword
  [73, [], ["Barole"]], // Partisan
  [74, [], ["Tinnsia (Shileska Hideout)"]], // Photon Ray
  [75, [], ["Tinnsia (Shileska Hideout)"]], // Plasma Cannon
  [76, [], ["Inferia City"]], // Poison Thorn
  [77, ["Mt. Mintche"]], // Pole Axe
  [78, [], ["Regulus Dojo"]], // Power Arms
  [79, [], ["Chambard"]], // Pretty Whistle
  [81, ["Nostos Cave"]], // Rapier
  [82, ["Starting equipment"], ["Mintche"]], // Rod
  [83, ["Gnome's Mine"], ["Imen (after the attack)","Imen"]], // Ruby Wand
  [84, ["Mt. Mintche"]], // Saber
  [85, ["Shadow Cavern"]], // Saint Halberd
  [86, ["Ras' equipment"]], // Saint Rapier
  [87, [], ["Imen"]], // Saw Saber
  [88, ["Barole"]], // Shamsel
  [89, [], ["Inferia City"]], // Short Lance
  [90, [], ["Regulus Dojo"]], // Short Spear
  [91, ["Swap for Hand Axe in Rasheans, start of game"], ["Regulus Dojo"]], // Short Sword
  [92, [], ["Imen","Luishka Station"]], // Silver Knuckles
  [93, [], ["Peruti (after the thaw)","Peruti"]], // Skull Staff
  [94, ["World map (between Gnome's Mine and Chat's Hut)"]], // Soul Eater
  [96, [], ["Barole"]], // Steel Sword
  [98, [], ["Peruti"]], // Tote Bag
  [99, ["Mt. Farlos","Farlos Sanctuary"], ["Peruti"]], // Trident
  [100, [], ["Tinnsia"]], // Trumpet
  [101, ["Sunken Ship"]], // Twinkle Flute
  [102, ["Efreet Gorge"]], // Venom
  [103, ["Ruins of Volt"]], // Voltic Sword
  [104, ["Sunken Ship"]], // Vorpal Sword
  [105, [], ["Imen"]], // War Hammer
  [106, ["Starting equipment"], ["Rasheans"]], // Whistle
  [108, ["First-class ferry (Inferia–Barole)"], ["Port Barole","Barole"]], // Ahmet Helm
  [109, ["Chat (starting equipment)","Aifread's Tomb"]], // Aifread's Hat
  [110, [], ["Imen","Luishka Station"]], // Amber Cloak
  [111, [], ["Jini (auction house)"]], // Angel Bracelet
  [112, ["Undine Stream"]], // Apple Shield
  [114, [], ["Tinnsia"]], // Battlesuit
  [115, ["Tower of Radiance"]], // Beam Shield
  [116, ["Chat's Hut (basement)"], ["Peruti"]], // Bloody Robe
  [117, ["Efreet Gorge"], ["Chambard"]], // Blue Ribbon
  [119, ["Efreet Gorge"], ["Barole"]], // Bracelet
  [120, ["Nostos Cave"], ["Barole"]], // Buckler
  [121, ["Tomb of Aifread","Aifread's Tomb"]], // Captain's Hat
  [122, ["First-class ferry (Inferia–Barole)"], ["Barole","Inferia City"]], // Chain Mail
  [124, ["Nostos Cave (rising tide)","Nereid's Labyrinth"], ["Inferia City"]], // Circlet
  [125, [], ["Rasheans"]], // Cloak
  [127, ["Efreet Gorge"], ["Chambard"]], // Cross Helm
  [128, ["Farlos Sanctuary"], ["Imen","Luishka Station"]], // Crystal Robe
  [129, ["Sunken Ship"]], // Cute Mitten
  [130, ["Inferia, underwater; 75, 123"]], // Diamond Armlet
  [131, ["Farlos Sanctuary"], ["Imen","Luishka Station"]], // Duel Helm
  [132, [], ["Chambard"]], // Feather Robe
  [133, [], ["Imen"]], // Fine Shield
  [134, ["Gnome's Mine"], ["Peruti (after the thaw)","Peruti"]], // Gold Bracelet
  [135, [], ["Chambard"]], // Gold Circlet
  [136, ["Tower of Radiance"]], // Golden Armor
  [137, ["Shrine underneath Farlos Sanctuary"]], // Golden Helm
  [138, [], ["Regulus Dojo"]], // Hard Leather
  [139, ["Shadow Cavern"]], // Holy Circlet
  [140, ["Inferia, underwater; 75, 123"]], // Holy Cloak
  [142, [], ["Inferia City"]], // Iron Wrist
  [143, [], ["Chambard"]], // Kitchen Mitten
  [144, ["Port Barole"], ["Chambard"]], // Kite Shield
  [145, ["Balir Castle"]], // Lapis Bracelet
  [146, [], ["Rasheans","Regulus Dojo"]], // Leather Helm
  [147, [], ["Rasheans"]], // Lid Shield
  [149, [], ["Jini (auction house)"]], // Magical Ribbon
  [150, [], ["Barole"]], // Misty Robe
  [151, ["Tomb of Aifread","Aifread's Tomb"]], // Moon Robe
  [152, ["Shizel Castle"]], // Mumbane
  [153, ["Tomb of Aifread","Regulus Knoll","Aifread's Tomb"]], // Mythril Bracelet
  [154, ["Gnome's Mine"]], // Mythril Circlet
  [155, ["Chat's Hut (basement)"]], // Mythril Helm
  [156, ["Regulus Knoll","Shizel Castle"]], // Mythril Mesh
  [157, ["Regulus Knoll"]], // Mythril Plate
  [158, ["Mt. Farlos"], ["Peruti"]], // Omega Shield
  [160, ["Ruins of Volt"]], // Pirate's Hat
  [161, [], ["Peruti"]], // Plate Mail
  [162, [], ["Tinnsia"]], // Pretty Mitten
  [163, ["Balir Castle"]], // Pretty Ribbon
  [164, ["Nostos Cave"]], // Protector
  [165, [], ["Jini (auction house)"]], // Rare Helm
  [166, ["Sunken Ship"]], // Rare Plate
  [167, ["Balir Castle"]], // Rare Shield
  [168, ["Gnome's Mine"]], // Red Shield
  [170, [], ["Mintche"]], // Ribbon
  [171, [], ["Chambard"]], // Ring Mail
  [172, [], ["Regulus Dojo"]], // Robe
  [173, [], ["Inferia City","Barole"]], // Round Shield
  [174, ["Balir Castle"]], // Scale Robe
  [175, [], ["Chambard"]], // Silk Cloak
  [176, ["Mt. Celsius"]], // Silver Cloak
  [177, ["Balir Castle"]], // Silver Plate
  [178, [], ["Rasheans"]], // Soft Leather
  [179, ["Shrine underneath Farlos Sanctuary"]], // Spirit Robe
  [180, [], ["Imen","Luishka Station"]], // Splint Mail
  [181, ["Efreet Gorge"]], // Square Shield
  [182, ["Nereid's Labyrinth"]], // Star Bracelet
  [183, ["Nereid's Labyrinth (2F)"]], // Star Circlet
  [184, ["Nereid's Labyrinth"]], // Star Cloak
  [185, ["Nereid's Labyrinth"]], // Star Helm
  [186, ["Tomb of Aifread"]], // Star Shield
  [187, ["Sylph Cavern"]], // Storm Shield
  [188, ["Imen (Meredy's house)"], ["Imen","Luishka Station"]], // Striped Ribbon
  [189, [], ["Peruti"]], // Tartan Ribbon
  [190, ["First-class ferry (Inferia–Barole)"], ["Chambard","Inferia City"]], // White Cloak
  [191, ["Rasheans Forest"], ["Regulus Dojo"]], // Wooden Shield
  [192, [], ["Regulus Dojo"]], // Wristband
  [193, ["Mt. Celsius"], [], ["Thunder Cape","Flare Cape"]], // Aqua Cape
  [194, ["Balir Castle"], [], ["Moon Crystal"]], // Black Onyx
  [195, ["Chat's Hut (basement)"], [], ["Warrior Symbol"]], // Blue Talisman
  [196, ["Max's Skills Sidequest, disc 3"]], // Canceler
  [197, [], ["Mintche"]], // Cape
  [198, ["Give 30 Lens to the woman in Chambard"]], // Celesti Cape
  [199, ["Give 10 Lens to the woman in Chambard"], [], ["Step Ring"]], // Combo Command
  [200, ["Shizel Castle"]], // Demon's Seal
  [202, ["Shadow Cavern"]], // Drain Charm
  [203, ["Chambard"]], // Elven Boots
  [204, [], [], ["Smash Cape","Thief's Cape"]], // Elven Cape
  [205, ["Mt. Farlos","Chat's Hut (basement)","Farlos Sanctuary"]], // Emerald Ring
  [206, ["Give 40 Lens to the woman in Chambard"]], // Extreme
  [207, [], [], ["Mystic Symbol"]], // Faerie Ring
  [208, ["Efreet Gorge","World map (island south of Forest of Temptation)"], [], ["Aqua Cape","Thunder Cape"]], // Flare Cape
  [210, ["Mt. Celsius"], ["Peruti"]], // Freeze Charm
  [211, [], [], ["Mental Bracelet"]], // Heal Bracelet
  [212, [], [], ["Mental Ring"]], // Holy Symbol
  [213, ["Nereid's Labyrinth"]], // Hyper Gauntlet
  [214, ["Give 20 Lens to the woman in Chambard"]], // Inferi Cape
  [215, ["Tower of Radiance"]], // Jet Boots
  [216, ["Give 50 Lens to the woman in Chambard"]], // Krona Symbol
  [217, [], ["Inferia City","Chambard"]], // Leather Cape
  [218, [], ["Chambard","Barole"]], // Magic Mist
  [219, [], [], ["Heal Bracelet"]], // Mental Bracelet
  [220, ["Sylph Cavern"], [], ["Holy Symbol"]], // Mental Ring
  [221, [], [], ["Black Onyx"]], // Moon Crystal
  [222, ["Regulus Knoll","Nereid's Labyrinth"], [], ["Faerie Ring"]], // Mystic Symbol
  [223, ["Nereid's Labyrinth"]], // Persha Boots
  [224, ["Undine Stream"], ["Barole"]], // Poison Charm
  [225, [], [], ["Resist Ring"]], // Protect Ring
  [226, ["Gnome's Mine"]], // Rabbit's Foot
  [228, [], [], ["Protect Ring"]], // Resist Ring
  [229, [], ["Jini (auction house)"]], // Resume Ring
  [230, ["Forest of Temptation"], [], ["Sephira"]], // Reverse Doll
  [231, ["Nereid's Labyrinth"]], // Reviverser
  [232, [], [], ["Reverse Doll"]], // Sephira
  [233, ["Inferia City Sidequest, disc 1"], [], ["Elven Cape"]], // Smash Cape
  [234, ["Chamballoon Challenge, disc 3"], [], ["Combo Command","Technical Ring"]], // Step Ring
  [235, ["Ruins of Volt"]], // Stun Bracelet
  [236, ["Ruins of Volt"], ["Barole","Tinnsia"]], // Stun Charm
  [237, ["Max (starting equipment)"]], // Talisman
  [238, ["Imen, after destruction, talk to Lotte"], [], ["Step Ring"]], // Technical Ring
  [239, [], ["Balir Castle"], ["Elven Cape"]], // Thief's Cape
  [240, ["Ruins of Volt","Celestia (187:14)"], [], ["Aqua Cape","Flare Cape"]], // Thunder Cape
  [241, ["Mt. Farlos","Farlos Sanctuary"], [], ["Blue Talisman"]], // Warrior Symbol
  [242, ["Chat's Hut (basement)"]], // Watercloud
  [243, ["Rasheans","Farlos Sanctuary"], ["Rasheans","Regulus Dojo","Mintche","Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Apple Gel
  [244, ["Inferia City, Gnome's Mine, Celestia underwater (226, 130), Tower of Radiance"], [], ["Lavender"]], // Bellebane
  [245, ["Gnome's Mine","Mt. Celsius","Aifread's Tomb","Regulus Knoll","Shizel Castle"], [], ["Miracle Gel"]], // Elixir
  [246, ["Efreet Gorge, Mt. Celsius, Celestia Underwater (142, 1), Tower of Radiance","Efreet Gorge","Mt. Celsius"], [], ["Bellebane"]], // Lavender
  [247, ["Inferia City","Sylph Cavern","Efreet Gorge","Farlos Sanctuary","Chat's Hut (basement)"], ["Imen","Luishka Station","Peruti","Tinnsia","Jini"], ["Apple Gel","Pine Gel"]], // Lemon Gel
  [248, ["Undine Stream","Sylph Cavern","Chat's Hut (basement)"], ["Morle","Inferia City","Barole","Chambard","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Melange Gel
  [249, ["Gnome's Mine"], ["Tinnsia","Jini"], ["Melange Gel"]], // Miracle Gel
  [250, ["Mt. Mintche","Sylph Cavern","Farlos Sanctuary"], ["Mintche","Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Orange Gel
  [251, ["Gnome's Mine","Chat's Hut (basement)","Ruins of Volt"], ["Luishka Station","Peruti","Tinnsia","Jini"], ["Lemon Gel","Orange Gel"]], // Pine Gel
  [252, ["Celestia (217, 70), Tomb of Aifread, Shizel's Castle","Aifread's Tomb","Shizel Castle"], [], ["Red Lavender"]], // Red Bellebane
  [253, ["Celestia (217, 70), Farlos Sanctuary again, Shizel's Castle","Shizel Castle"], [], ["Red Bellebane"]], // Red Lavender
  [254, ["Ruins of Volt, Shizel's Castle","Ruins of Volt","Shizel Castle"], [], ["Red Savory"]], // Red Sage
  [255, ["Tomb of Aifread","Aifread's Tomb","Shizel Castle"], [], ["Red Sage"]], // Red Savory
  [256, ["Efreet Gorge, Mt. Celsius, Ruins of Volt, Celestia Underwater (119, 121), Tower of Radiance","Efreet Gorge","Mt. Celsius"], [], ["Savory"]], // Sage
  [257, ["First-class ferry (Inferia–Barole)","Gnome's Mine","Inferia (underwater, 76:123)","Tower of Radiance"], [], ["Sage"]], // Savory
  [258, ["First-class ferry (Inferia–Barole)","Tower of Radiance"], [], ["Tuna"]], // Tuna Gel
  [259, ["Forest of Temptation"]], // Charm Bottle
  [260, [], ["Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"], ["Holy Bottle"]], // Dark Bottle
  [261, ["Forest of Temptation","Farlos Sanctuary"], ["Inferia City","Barole","Chambard","Imen","Luishka Station","Tinnsia","Jini"]], // Flare Bottle
  [262, ["Mt. Mintche Observatory"], ["Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"], ["Dark Bottle"]], // Holy Bottle
  [263, ["Sylph Cavern","Efreet Gorge","Farlos Sanctuary","Mt. Celsius"], ["Rasheans","Regulus Dojo","Mintche","Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"], ["Panacea Bottle"]], // Life Bottle
  [264, ["Celestia (228:121)"], [], ["Charm Bottle"]], // Miracle Charm
  [265, ["Nostos Cave","Chat's Hut (basement)","Ruins of Volt"], ["Rasheans","Regulus Dojo","Mintche","Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Panacea Bottle
  [266, ["Chambard","Efreet Gorge","Gnome's Mine","Mt. Celsius","Ruins of Volt","Sunken Ship"], ["Van Eltia"]], // Rune Bottle
  [267, ["Forest of Temptation","Mt. Celsius"], ["Barole","Chambard","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Syrup Bottle
  [268, [], ["Imen","Peruti","Tinnsia"]], // Amango
  [269, [], ["Chambard","Imen","Tinnsia"]], // Banana
  [270, [], ["Chambard","Luishka Station"]], // Beet
  [271, [], ["Luishka Station","Peruti","Tinnsia"]], // Black Satay
  [272, [], ["Rasheans","Mintche","Morle","Inferia City","Barole","Chambard","Imen","Tinnsia"]], // Bread
  [273, [], ["Regulus Dojo","Morle","Barole","Chambard","Imen","Luishka Station"]], // Cabbage
  [274, [], ["Regulus Dojo","Morle","Barole","Chambard"]], // Carrot
  [275, [], ["Rasheans","Mintche","Morle","Inferia City","Barole","Chambard","Imen","Peruti","Tinnsia"]], // Cheese
  [276, [], ["Morle","Inferia City","Chambard","Imen"]], // Cucumber
  [277, [], ["Inferia City","Chambard","Peruti","Tinnsia"]], // Egg
  [278, [], ["Regulus Dojo","Mintche","Inferia City","Chambard"]], // Bear Meat
  [279, [], ["Morle","Inferia City","Barole","Chambard"]], // Kirima
  [280, [], ["Chambard","Imen","Peruti","Tinnsia"]], // Kiwi
  [281, [], ["Chambard"]], // Konia
  [282, [], ["Morle","Inferia City","Barole","Chambard"]], // Lemon
  [283, [], ["Rasheans","Mintche","Morle","Inferia City","Chambard","Imen"]], // Lettuce
  [284, [], ["Barole","Chambard","Imen","Peruti","Tinnsia"]], // Milk
  [285, [], ["Mintche","Inferia City","Chambard","Luishka Station"]], // Onion
  [286, [], ["Gnome's Mine (Gnome Village)/Peruti","Peruti","Tinnsia"]], // Panyan
  [287, [], ["Barole","Chambard","Peruti","Tinnsia"]], // Pasta
  [288, [], ["Barole","Chambard","Luishka Station"]], // Potato
  [289, [], ["Gnome's Mine (Gnome Village)","Katz Village"]], // Purple Satay
  [290, [], ["Chambard"]], // Radish
  [291, [], ["Luishka Station","Peruti"]], // Red Satay
  [292, [], ["Mintche","Inferia City","Chambard","Imen","Luishka Station","Peruti","Tinnsia"]], // Rice
  [293, [], ["Port Barole","Barole","Peruti"]], // Shrimp
  [294, [], ["Port Barole","Barole","Chambard","Peruti"]], // Squid
  [295, [], ["Morle","Chambard","World map (riverside merchant north of Barole)"]], // Strawberry
  [296, [], ["Chambard","Luishka Station"]], // Tofu
  [297, [], ["Inferia City","Mintche","Chambard","Imen","Luishka Station"]], // Tomato
  [298, [], ["Port Barole","Barole","Chambard","Peruti"]], // Tuna
  [299, [], ["Imen","Luishka Station","Peruti","Tinnsia"]], // Tusk Meat
  [300, [], ["Imen","Luishka Station","Peruti","Tinnsia"]], // White Satay
  [301, ["Gnome's Mine, Chat's Hut, Mt. Celsius, Ruins of Volt, Tomb of Aifread","Chat's Hut (basement)","Aifread's Tomb"]], // All-Divide
  [302, ["Rasheans (elder's medicine quest)"]], // Banrea
  [303, ["Luishka's ruined mansion, Disc 3"]], // Bush Baby
  [304, ["Bikini shop in Chambard, Disc 3"]], // Button
  [305, ["Gnome's Mine"]], // Colrain's Vase
  [306, [], ["Mintche (student; 10,000 gald)"]], // Crib Sheet
  [310, [], ["Jini (auction house)"], ["Earth Shard"]], // Earth Crystal
  [311, ["Tower of Radiance","Inferia (underwater, 142:1)"]], // Earth Shard
  [312, ["Put Farah as the first party member and and search the dresser in Farah's house"]], // Face Powder
  [313, ["Port Barole"], ["Port of Inferia","Jini (auction house)"], ["Fire Shard"]], // Fire Crystal
  [314, ["Efreet Gorge, Celestia Underwater (119, 121), Tower of Radiance"]], // Fire Shard
  [318, ["Mt. Celsius"], ["Van Eltia"]], // Hourglass
  [319, [], ["Jini (auction house)"]], // Light Crystal
  [320, ["Cooking failure"]], // Light Shard
  [321, ["Aifread's Tomb"]], // Rozania's Dress
  [322, [], ["Jini (auction house)"], ["Shadow Shard"]], // Shadow Crystal
  [323, ["Regulus Knoll"], ["Jini (auction house)"]], // Shadow Shard
  [324, ["Celestia (underwater: 56:112, 153:164, 167:112, 228:41, 3:151)"]], // Silver Cage
  [325, ["Celestia (52:153)"], ["Jini (auction house)"], ["Snow Shard"]], // Snow Crystal
  [326, ["Celestia (52, 153), Celestia Underwater (226, 130), Tower of Radiance"]], // Snow Shard
  [328, ["Rasheans Forest"], ["Regulus Dojo","Mintche","Morle","Inferia City","Barole","Chambard","Farlos Sanctuary","Imen","Luishka Station","Peruti","Tinnsia","Jini"]], // Spectacles
  [330, ["Celestia (203:76)","Regulus Knoll"], ["Jini (auction house)"], ["Volt Shard"]], // Volt Crystal
  [331, ["Celestia (203, 76), Tower of Radiance"]], // Volt Shard
  [332, ["Forest of Temptation","Port of Inferia","Barole"], ["Jini (auction house)"], ["Water Shard"]], // Water Crystal
  [333, ["Port Inferia, Port Barole, Celestia Underwater (75, 123), Tower of Radiance"]], // Water Shard
  [335, ["Forest of Temptation","World map (west of Barole)"], ["Jini (auction house)"], ["Wind Shard"]], // Wind Crystal
  [336, ["World map (west of Barole)","Inferia (underwater, 226:130)","Tower of Radiance"]], // Wind Shard
  [337, ["Inferia Castle (Roen, story)"]], // Boarding Pass
  [338, [], ["Jini (at night)"]], // Celesea Map
  [339, ["Peruti (Guston, after the thaw)"]], // Celestia Map
  [340, ["Rasheans"]], // Collector's Book
  [342, ["Mt. Celsius"]], // Freeze Ring
  [343, ["Regulus Knoll"]], // Galaxy Stone
  [344, ["Van Eltia (Chat, story)"]], // GPS
  [345, ["Morle (Mazet, after Morle Backwoods)"]], // Inferia Map
  [346, ["Sunken Ship"]], // Insea Map
  [348, ["Regulus Dojo (manual controls tutorial)"]], // Manual
  [349, ["Peruti (Guston, after the thaw)"]], // Miacis Badge
  [351, ["Morle (Mazet, story)"]], // Orz Earring
  [353, ["Balir Castle (Ras, story)"]], // Seyfert Key
  [354, ["Efreet Gorge (story)"]], // Sorcerer's Ring
  [355, ["Imen (weapon shop, after visiting Imen Station)"]], // Train Cage
  [356, ["Gnome's Mine (Meredy, after the lift)"]], // WHIS
];
