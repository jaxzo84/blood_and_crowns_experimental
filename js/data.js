// Blood & Crowns EXPERIMENTAL Force Builder - Game Data
// Based on Blood & Crowns rulebook (Edition 1.1) + Experimental Rules v1
// ⚗ marks experimental content

const BC_DATA = {

  // ============================================================
  // STANDARD LEADERS
  // Experimental: Alternate retinue system (leaders have specific
  // retinue type options, leader cost is +X added to retinue cost)
  // ============================================================
  standardLeaders: {
    magnate: {
      id: "magnate", name: "Magnate", cost: 5, leaderBonus: "+5",
      shoot: "-/5", melee: "5/5", resolve: 4,
      commandPoints: 2, commandRange: '8"', retinueSize: "3-6",
      experienceLevel: "Veteran", arms: "Standard Melee Weapon",
      specialRules: ["Prize"],
      // ⚗ Alternate retinue system: Magnate uses Vet Men-at-Arms (mounted or afoot)
      allowedRetinueUnits: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted"],
      upgrades: [
        { id: "destriers", name: "Destriers or Coursers", type: "model", costPerModel: 5, description: "Retinue gains Mounted, Heavy Cavalry, and Impetuous" },
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "Armor upgrade" },
        { id: "full_harness", name: "Full Harness", type: "unit", cost: 10, description: "Armor upgrade" },
        { id: "poleaxes_leader", name: "Poleaxes", type: "unit", cost: 5, description: "Unit gains Poleaxes" },
      ]
    },
    noble: {
      id: "noble", name: "Noble", cost: 3, leaderBonus: "+3",
      shoot: "-/5", melee: "5/5", resolve: 4,
      commandPoints: 2, commandRange: '6"', retinueSize: "3-6",
      experienceLevel: "Veteran", arms: "Standard Melee Weapon",
      specialRules: ["Prize"],
      // ⚗ Noble: Vet or non-vet Men-at-Arms (mounted or afoot)
      allowedRetinueUnits: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted", "men_at_arms_afoot", "men_at_arms_mounted"],
      upgrades: [
        { id: "destriers", name: "Destriers or Coursers", type: "model", costPerModel: 5, description: "Retinue gains Mounted, Heavy Cavalry, and Impetuous" },
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "Armor upgrade" },
        { id: "full_harness", name: "Full Harness", type: "unit", cost: 10, description: "Armor upgrade" },
        { id: "poleaxes_leader", name: "Poleaxes", type: "unit", cost: 5, description: "Unit gains Poleaxes" },
      ]
    },
    knight_banneret: {
      id: "knight_banneret", name: "Knight Banneret", cost: 0, leaderBonus: "+0",
      shoot: "-/5", melee: "5/5", resolve: 5,
      commandPoints: 1, commandRange: '6"', retinueSize: "3-6",
      experienceLevel: "Veteran", arms: "Standard Melee Weapon",
      specialRules: ["Prize"],
      // ⚗ Knight Banneret: Men-at-Arms or Veteran Footmen
      allowedRetinueUnits: ["men_at_arms_afoot", "men_at_arms_mounted", "veteran_footmen"],
      upgrades: [
        { id: "destriers", name: "Destriers or Coursers", type: "model", costPerModel: 5, description: "Retinue gains Mounted, Heavy Cavalry, and Impetuous" },
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "Armor upgrade" },
        { id: "full_harness", name: "Full Harness", type: "unit", cost: 10, description: "Armor upgrade" },
        { id: "poleaxes_leader", name: "Poleaxes", type: "unit", cost: 5, description: "Unit gains Poleaxes" },
      ]
    },
    merchant: {
      id: "merchant", name: "Merchant", cost: 2, leaderBonus: "+2",
      shoot: "-", melee: "7", resolve: 8,
      commandPoints: 2, commandRange: '6"', retinueSize: "3-8",
      experienceLevel: "Trained", arms: "Standard Melee Weapon",
      specialRules: ["Expert Sailors", "Arrested", "Ship's Master"],
      seaBattleOnly: true,
      // ⚗ Merchant: Able Seamen or Mariners
      allowedRetinueUnits: ["able_seamen", "mariners"],
      unitComposition: "1 Leader and 2+ Mariners",
      upgrades: [
        { id: "musician_sea", name: "Musician", type: "unit", cost: 3, description: "Replaces a model; Command Range ×2, no LoS needed for CP. That model cannot attack." },
        { id: "compensated", name: "Compensated", type: "unit", cost: 3, description: "Removes the Arrested special rule from the retinue." },
        { id: "master_seaman_upg", name: "Master Seaman", type: "unit", cost: 3, description: "Leader gains the Master Seaman special rule." },
      ]
    }
  },

  // ============================================================
  // LEGENDARY LEADERS
  // ============================================================
  legendaryLeaders: {
    edward_black_prince: {
      id: "edward_black_prince", name: "Edward The Black Prince", cost: 10,
      retinueType: "magnate", allowedRetinueTypes: ["magnate"],
      specialRules: ["Prize, Great", "Commanding Presence", "Royal Banner", "Flower of Chivalry"],
      ability: "La Malheureuse Journée: When activated with The Black Prince's card, all enemy units take a Resolve Test.",
      factions: ["england_wales_ireland"], companylists: ["english_army_crecy"]
    },
    henry_v: {
      id: "henry_v", name: "Henry V, King of England and France", cost: 45,
      retinueType: "magnate", allowedRetinueTypes: ["magnate"],
      specialRules: ["Prize, Great", "Royal Banner"],
      ability: "Into the Breach: Units that receive a CP from Henry V and perform a Charge gain Hard Chargers until end of action.",
      factions: ["england_wales_ireland"], companylists: ["english_army_agincourt"]
    },
    henry_hotspur: {
      id: "henry_hotspur", name: "Henry 'Hotspur' Percy", cost: 10,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize"],
      ability: "Hotspur: Company loses 'For England and Saint George!', but his retinue and Heavy Cavalry within command range gain Counter Charge.",
      factions: ["england_wales_ireland"], companylists: ["english_army_scotland"]
    },
    geoffroi_de_charny: {
      id: "geoffroi_de_charny", name: "Geoffroi de Charny", cost: 20,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize, Great"],
      ability: "Bearer of the Oriflamme: No Banner Bearer; carries Oriflamme free granting Very Inspiring. Chevalier de l'Étoile: Gains Stubborn and Stalwart.",
      factions: ["france"], companylists: ["french_army_crecy"]
    },
    bertrand_du_guesclin: {
      id: "bertrand_du_guesclin", name: "Bertrand du Guesclin", cost: 15,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize"],
      ability: "Fabian Strategy: He and friendly units within command range may always Fall Back even if Shaken. The Eagle of Brittany: Once per game designate one enemy as Hatred target.",
      factions: ["france"], companylists: ["french_army_crecy"]
    },
    joan_of_arc: {
      id: "joan_of_arc", name: "Joan of Arc", cost: 30,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize", "Martyr", "Force of Will (Queen)"],
      ability: "Shed No Blood: Joan does not add a die when her retinue conducts a Melee Attack; instead she has the Inspiring special rule. ⚠ Noble retinue required.",
      factions: ["france"], companylists: ["french_army_orleans"]
    },
    james_douglas: {
      id: "james_douglas", name: "James Douglas, 2nd Earl of Douglas", cost: 15,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize", "Ruthless", "Chevauchée"],
      ability: "Black Douglas: Friendly units within command range and LoS gain Hatred (English) for this activation.",
      factions: ["scotland"], companylists: ["scottish_wars_independence", "scottish_raiders", "scottish_1419"]
    },
    robert_the_bruce: {
      id: "robert_the_bruce", name: "Robert the Bruce, King of Scotland", cost: 25,
      retinueType: "magnate", allowedRetinueTypes: ["magnate"],
      specialRules: ["Prize, Great", "Royal Banner"],
      ability: "Favored Axe: Roll separately +1 (max 10); natural 1 breaks it. 'The Scottis Fay' (King): When activated with a King card, all friendly units gain War Cry until end of activation.",
      factions: ["scotland"], companylists: ["scottish_wars_independence"]
    },
    john_stewart_darnley: {
      id: "john_stewart_darnley", name: "John Stewart of Darnley", cost: 15,
      retinueType: "noble", allowedRetinueTypes: ["noble"],
      specialRules: ["Prize"],
      ability: "Avant Darnley!: His retinue may perform three Move actions during activation. Constable of the Scots: May replace one Vanguard unit with a Reserve unit.",
      factions: ["scotland"], companylists: ["scottish_1419"]
    },
    pedro_de_castilla: {
      id: "pedro_de_castilla", name: "Pedro de Castilla", cost: 10,
      retinueType: "magnate", allowedRetinueTypes: ["magnate"],
      specialRules: ["Royal Banner"],
      ability: "Indebted: Once per game after spending a Favor, cancel all results and Favor returns. El Justo o El Cruel: When Pedro eliminates a Prize, roll 1d10 for special effect.",
      factions: ["spanish_kingdoms"], companylists: ["forces_pedro"]
    },
    enrique_de_trastamara: {
      id: "enrique_de_trastamara", name: "Enrique de Trastámara", cost: 20,
      retinueType: "magnate", allowedRetinueTypes: ["magnate"],
      specialRules: ["Royal Banner"],
      ability: "French Advisor: May replace one guard model with Bertrand du Guesclin for free (Fabian Strategy, Prize). Fratricida: If Pedro de Castilla is eliminated he is not captured — earns 1 Renown.",
      factions: ["spanish_kingdoms"], companylists: ["forces_enrique"]
    },
    john_crabbe: {
      id: "john_crabbe", name: "John Crabbe", cost: 20,
      retinueType: "knight_banneret", allowedRetinueTypes: ["knight_banneret"],
      specialRules: ["Wanted"],
      ability: "Lord Upon the Sea: When used as Ship's Master gains Inspiring and Master Seaman. Where the Winds Blow: For sea battles may lead any faction. Born of the Sea: Mariners ignore Arrested.",
      factions: ["unaligned"], companylists: ["pirate_merchant_crew"]
    }
  },

  // ============================================================
  // UNIT PROFILES
  // ⚗ Updated costs per Experimental Rules v1
  // ============================================================
  units: {
    // MEN-AT-ARMS — ⚗ Updated costs (6/8 instead of 7/9)
    men_at_arms_afoot: {
      id: "men_at_arms_afoot", name: "Men-at-Arms, Afoot",
      costPerModel: 6, // ⚗ Updated from 7
      experimental: true, experimentalNote: "Cost updated: 6 FP/model (was 7)",
      minModels: 3, maxModels: 8, // ⚗ Updated max from 6 to 8
      experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 6,
      specialRules: [],
      upgrades: [
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "+6 pts unit upgrade" },
        { id: "poleaxes", name: "Poleaxes", type: "unit", cost: 5, description: "+5 pts, gain Poleaxes special rule" }
      ]
    },
    vet_men_at_arms_afoot: {
      id: "vet_men_at_arms_afoot", name: "Veteran Men-at-Arms, Afoot",
      costPerModel: 8, // ⚗ Updated from 9
      experimental: true, experimentalNote: "Cost updated: 8 FP/model (was 9)",
      minModels: 3, maxModels: 8, // ⚗ Updated max from 6 to 8
      experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/5", melee: "5/5", resolve: 5,
      specialRules: [],
      upgrades: [
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "+6 pts unit upgrade" },
        { id: "full_harness", name: "Full Harness", type: "unit", cost: 10, description: "+10 pts unit upgrade" },
        { id: "poleaxes", name: "Poleaxes", type: "unit", cost: 5, description: "+5 pts, gain Poleaxes special rule" }
      ]
    },
    men_at_arms_mounted: {
      id: "men_at_arms_mounted", name: "Men-at-Arms, Mounted", costPerModel: 12,
      minModels: 3, maxModels: 6, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "6/6", resolve: 6,
      specialRules: ["Heavy Cavalry", "Mounted", "Impetuous"],
      upgrades: [
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "+6 pts unit upgrade" }
      ]
    },
    vet_men_at_arms_mounted: {
      id: "vet_men_at_arms_mounted", name: "Veteran Men-at-Arms, Mounted", costPerModel: 14,
      minModels: 3, maxModels: 6, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "5/5", resolve: 5,
      specialRules: ["Heavy Cavalry", "Mounted", "Impetuous"],
      upgrades: [
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "+6 pts unit upgrade" },
        { id: "full_harness", name: "Full Harness", type: "unit", cost: 10, description: "+10 pts unit upgrade" }
      ]
    },
    esquires: {
      id: "esquires", name: "Esquires", costPerModel: 12,
      minModels: 3, maxModels: 6, experienceLevel: "Inexperienced",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 5,
      specialRules: ["Heavy Cavalry", "Mounted", "Impetuous", "Glory Hounds"],
      upgrades: [
        { id: "plate_mail", name: "Plate & Mail", type: "unit", cost: 6, description: "+6 pts unit upgrade" }
      ]
    },
    // LIGHT CAVALRY
    hobelars: {
      id: "hobelars", name: "Hobelars", costPerModel: 5,
      minModels: 3, maxModels: 6, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "7/8", melee: "7/7", resolve: 6,
      specialRules: ["Mounted", "Surefooted", "Defensive Reaction (Evade)", "Light Cavalry"],
      upgrades: [
        { id: "javelins", name: "Javelins", type: "unit", cost: 4, description: "+4 pts, entire unit armed with Javelins" }
      ]
    },
    jinetes: {
      id: "jinetes", name: "Jinetes", costPerModel: 6,
      minModels: 3, maxModels: 6, experienceLevel: "Trained",
      arms: "Standard Melee Weapon, Javelins", shoot: "7/8", melee: "7/8", resolve: 6,
      specialRules: ["Mounted", "Defensive Reaction (Evade)", "Light Cavalry", "Hit & Run"],
      upgrades: []
    },
    // ARCHERS — ⚗ Updated cost
    archers: {
      id: "archers", name: "Archers",
      costPerModel: 8, // ⚗ Updated from 6
      experimental: true, experimentalNote: "Cost updated: 8 FP/model (was 6)",
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon and Bow", shoot: "6/8", melee: "8/8", resolve: 6,
      specialRules: ["Defensive Reaction (Shoot)"],
      upgrades: []
    },
    archers_english: {
      id: "archers_english", name: "Archers, English", costPerModel: 10,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon and War Bow", shoot: "6/8", melee: "7/7", resolve: 6,
      specialRules: ["Arrow Storm (2)", "Defensive Reaction (Shoot)", "Ammunition (1)"],
      upgrades: [
        { id: "mounted_archers", name: "Mounted Archers", type: "model", costPerModel: 3, description: "+3 pts per model" }
      ]
    },
    archers_english_veteran: {
      id: "archers_english_veteran", name: "Archers, English Veteran", costPerModel: 12,
      minModels: 3, maxModels: 8, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon and War Bow", shoot: "5/7", melee: "7/7", resolve: 5,
      specialRules: ["Arrow Storm (3)", "Defensive Reaction (Shoot)", "Ammunition (1)"],
      upgrades: [
        { id: "mounted_archers", name: "Mounted Archers", type: "model", costPerModel: 3, description: "+3 pts per model" }
      ]
    },
    archers_welsh: {
      id: "archers_welsh", name: "Archers, Welsh", costPerModel: 13,
      minModels: 3, maxModels: 8, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon and War Bow", shoot: "5/8", melee: "7/7", resolve: 5,
      specialRules: ["Arrow Storm (3)", "Defensive Reaction (Shoot)", "Ammunition (1)", "Ambush"],
      upgrades: []
    },
    // CROSSBOWMEN
    crossbowmen_light: {
      id: "crossbowmen_light", name: "Crossbowmen, Light", costPerModel: 5,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon and Light Crossbow", shoot: "7/8", melee: "8/8", resolve: 6,
      specialRules: ["Reload (2)", "Defensive Reaction (Shoot)"],
      upgrades: [
        { id: "mounted_archers", name: "Mounted Archers", type: "model", costPerModel: 3, description: "+3 pts per model" }
      ]
    },
    crossbowmen_heavy: {
      id: "crossbowmen_heavy", name: "Crossbowmen, Heavy", costPerModel: 8,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon and Heavy Crossbow", shoot: "6/7", melee: "7/8", resolve: 6,
      specialRules: ["Penetrating Shot", "Reload (2)", "Defensive Reaction (Shoot)"],
      upgrades: [
        { id: "pavises", name: "Pavises", type: "unit", cost: 5, description: "+5 pts unit, gains Pavises special rule" },
        { id: "pavisiers", name: "Pavisiers", type: "special", cost: 0, description: "See Pavisiers special rule — up to half models replaced, unit max +4, 9 pts/model" }
      ]
    },
    crossbowmen_genoese: {
      id: "crossbowmen_genoese", name: "Crossbowmen, Genoese", costPerModel: 9,
      minModels: 3, maxModels: 8, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon and Heavy Crossbow", shoot: "5/7", melee: "7/8", resolve: 6,
      specialRules: ["Penetrating Shot", "Reload (2)", "Defensive Reaction (Shoot)"],
      upgrades: [
        { id: "pavises", name: "Pavises", type: "unit", cost: 5, description: "+5 pts unit, gains Pavises special rule" },
        { id: "pavisiers", name: "Pavisiers", type: "special", cost: 0, description: "See Pavisiers special rule" }
      ]
    },
    // ⚗ NEW: HANDGUNNERS
    handgunners: {
      id: "handgunners", name: "Handgunners",
      costPerModel: 4, experimental: true,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Handgonne and Standard Melee Weapon", shoot: "7/8", melee: "8/8", resolve: 7,
      specialRules: ["Inaccurate (2)", "Limited Range (12\")", "Reload (3)", "Unstable Load", "Variable Quality"],
      upgrades: []
    },
    // ⚗ NEW: HANDGUNNERS (Burgundian Mercenary variant)
    handgunners_burgundian: {
      id: "handgunners_burgundian", name: "Handgunners, Burgundian Mercenary",
      costPerModel: 4, experimental: true,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Handgonne and Standard Melee Weapon", shoot: "7/8", melee: "8/8", resolve: 7,
      specialRules: ["Inaccurate (2)", "Limited Range (12\")", "Reload (3)", "Unstable Load", "Variable Quality", "Mercenaries"],
      upgrades: []
    },
    // ⚗ NEW: HAQUEBUTIERS (Matchlock)
    haquebutiers: {
      id: "haquebutiers", name: "Haquebutiers",
      costPerModel: 6, experimental: true,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Matchlock and Standard Melee Weapon", shoot: "7/8", melee: "8/7", resolve: 6,
      specialRules: ["Inaccurate (1)", "Limited Range (16\")", "Reload (3)", "Variable Quality"],
      upgrades: []
    },
    // ⚗ NEW: CANNON CREW
    cannon_crew: {
      id: "cannon_crew", name: "Cannon Crew",
      costPerModel: 2, experimental: true,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Tools", shoot: "-/9", melee: "9/9", resolve: 8,
      specialRules: ["Improvised Weapons"],
      upgrades: [],
      notes: "⚗ Requires at least one cannon in the Company. See artillery rules."
    },
    // FOOTMEN
    feudal_levy: {
      id: "feudal_levy", name: "Feudal Levy", costPerModel: 3,
      minModels: 6, maxModels: 12, experienceLevel: "Inexperienced",
      arms: "Standard Melee Weapon", shoot: "-/8", melee: "8/8", resolve: 7,
      // ⚗ Updated rule
      specialRules: ["Commoners"],
      experimental: true, experimentalNote: "⚗ Commoners rule added: Characters may not be added to Feudal Levy unless otherwise stated.",
      upgrades: []
    },
    footmen: {
      id: "footmen", name: "Footmen", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "7/7", resolve: 6,
      specialRules: [],
      upgrades: [
        { id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }
      ]
    },
    footmen_spearmen: {
      id: "footmen_spearmen", name: "Footmen (Spearmen)", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "7/7", resolve: 6,
      specialRules: [], upgrades: [],
      notes: "⚠ May not take the Polearms upgrade."
    },
    footmen_gascon: {
      id: "footmen_gascon", name: "Footmen (Gascons)", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "7/7", resolve: 6,
      specialRules: [],
      upgrades: [{ id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }]
    },
    veteran_footmen_gascon: {
      id: "veteran_footmen_gascon", name: "Veteran Footmen (Gascons)", costPerModel: 6,
      minModels: 3, maxModels: 12, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 6,
      specialRules: [],
      upgrades: [{ id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }]
    },
    veteran_footmen_spearmen: {
      id: "veteran_footmen_spearmen", name: "Veteran Footmen (Spearmen)", costPerModel: 6,
      minModels: 3, maxModels: 12, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 6,
      specialRules: [], upgrades: [],
      notes: "⚠ May not take the Polearms upgrade."
    },
    footmen_burgundian: {
      id: "footmen_burgundian", name: "Footmen (Burgundians)", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "7/7", resolve: 6,
      specialRules: ["Reluctant Allies"],
      upgrades: [{ id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }]
    },
    veteran_footmen_burgundian: {
      id: "veteran_footmen_burgundian", name: "Veteran Footmen (Burgundians)", costPerModel: 6,
      minModels: 3, maxModels: 12, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 6,
      specialRules: ["Reluctant Allies"],
      upgrades: [{ id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }]
    },
    veteran_footmen: {
      id: "veteran_footmen", name: "Veteran Footmen",
      costPerModel: 7, // ⚗ Updated from 6
      experimental: true, experimentalNote: "Cost updated: 7 FP/model (was 6)",
      minModels: 3, maxModels: 12, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/6", melee: "6/6", resolve: 6,
      specialRules: [],
      upgrades: [{ id: "polearms", name: "Polearms", type: "unit", cost: 5, description: "+5 pts, gain Polearms special rule" }]
    },
    galloglass: {
      id: "galloglass", name: "Galloglass (Gallóglaigh)", costPerModel: 6,
      minModels: 3, maxModels: 8, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "-/7", melee: "5/6", resolve: 5,
      specialRules: ["Hard Chargers"], upgrades: []
    },
    kern: {
      id: "kern", name: "Kern (Ceithrenn)", costPerModel: 4,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "7/8", melee: "7/8", resolve: 6,
      specialRules: ["Defensive Reaction (Evade)", "Elusive"],
      upgrades: [
        { id: "javelin_skirmishers", name: "Javelin Skirmishers", type: "unit", cost: 4, description: "+4 pts, armed with Javelins, gains Hit & Run and Defensive Reaction (Shoot)" }
      ]
    },
    pikemen: {
      id: "pikemen", name: "Pikemen", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Pike and Standard Melee Weapon", shoot: "-/8", melee: "7/7", resolve: 6,
      specialRules: ["Brace (2)"], upgrades: []
    },
    slingers: {
      id: "slingers", name: "Slingers", costPerModel: 3,
      minModels: 3, maxModels: 8, experienceLevel: "Trained",
      arms: "Standard Melee Weapon and Sling", shoot: "6/8", melee: "8/8", resolve: 7,
      specialRules: ["Defensive Reaction (Evade)", "Defensive Reaction (Shoot)"],
      upgrades: []
    },
    // NAVAL
    able_seamen: {
      id: "able_seamen", name: "Able Seamen", costPerModel: 4,
      minModels: 3, maxModels: 12, experienceLevel: "Veteran",
      arms: "Standard Melee Weapon", shoot: "7/8", melee: "6/7", resolve: 5,
      specialRules: ["Expert Sailors"],
      upgrades: [{ id: "gads", name: "Gads", type: "unit", cost: 4, description: "+4 pts, unit armed with gads and gains Gads special rule" }]
    },
    mariners: {
      id: "mariners", name: "Mariners", costPerModel: 3,
      minModels: 3, maxModels: 12, experienceLevel: "Trained",
      arms: "Standard Melee Weapon", shoot: "7/8", melee: "7/8", resolve: 5,
      specialRules: ["Sailors", "Arrested"],
      upgrades: [{ id: "gads", name: "Gads", type: "unit", cost: 4, description: "+4 pts, unit armed with gads and gains Gads special rule" }]
    },
    ships_boys: {
      id: "ships_boys", name: "Ship's Boys", costPerModel: 3,
      minModels: 3, maxModels: 12, experienceLevel: "Inexperienced",
      arms: "Standard Melee Weapon", shoot: "7/7", melee: "9/9", resolve: 6,
      specialRules: ["Sailors", "Arrested"],
      upgrades: [{ id: "gads", name: "Gads", type: "unit", cost: 4, description: "+4 pts, unit armed with gads and gains Gads special rule" }]
    }
  },

  // ============================================================
  // ⚗ CANNON PROFILES (Experimental Rules v1, p.5)
  // ============================================================
  cannons: {
    pot_de_fer: {
      id: "pot_de_fer", name: "Pot-de-Fer", cost: 10, experimental: true,
      batterySize: "1–3", minCrew: 1, baseHitTN: 4, damageDice: "1 / —",
      rangePenaltyInc: '4"', mount: "Fixed Frame",
      specialRules: ["Powerful (1)", "Single Fire", "Variable Quality"],
      options: []
    },
    ribauldequin: {
      id: "ribauldequin", name: "Ribauldequin", cost: 15, experimental: true,
      batterySize: "1", minCrew: 3, baseHitTN: 3, damageDice: "1d3 / —",
      rangePenaltyInc: '6"', mount: "Field Carriage",
      specialRules: ["Penetrating Shot", "Powerful (1)", "Single Fire", "Variable Quality"],
      options: []
    },
    veuglaire_light: {
      id: "veuglaire_light", name: "Veuglaire, Light", cost: 20, experimental: true,
      batterySize: "1", minCrew: 2, baseHitTN: 4, damageDice: "1 / —",
      rangePenaltyInc: '6"', mount: "Fixed Frame",
      specialRules: ["Powerful (1)", "Reload (3)", "Variable Quality"],
      options: []
    },
    veuglaire_medium: {
      id: "veuglaire_medium", name: "Veuglaire, Medium", cost: 35, experimental: true,
      batterySize: "1", minCrew: 2, baseHitTN: 4, damageDice: "1 / —",
      rangePenaltyInc: '6"', mount: "Fixed Frame",
      specialRules: ["Powerful (2)", "Reload (4)", "Variable Quality"],
      options: [
        { name: "Field Carriage (+5 pts each)", cost: 5 },
        { name: "Naval Mount (free, sea battles only)", cost: 0 }
      ]
    },
    cannon_light: {
      id: "cannon_light", name: "Cannon, Light", cost: 30, experimental: true,
      batterySize: "1", minCrew: 4, baseHitTN: 4, damageDice: "1 / —",
      rangePenaltyInc: '8"', mount: "Fixed Frame",
      specialRules: ["Powerful (1)", "Reload (1)", "Variable Quality"],
      options: [{ name: "Field Carriage (+10 pts each)", cost: 10 }]
    },
    cannon_medium: {
      id: "cannon_medium", name: "Cannon, Medium", cost: 40, experimental: true,
      batterySize: "1", minCrew: 4, baseHitTN: 4, damageDice: "1 / —",
      rangePenaltyInc: '8"', mount: "Fixed Frame",
      specialRules: ["Powerful (2)", "Reload (1)", "Variable Quality"],
      options: [{ name: "Field Carriage (+10 pts each)", cost: 10 }]
    },
    bombardelle: {
      id: "bombardelle", name: "Bombardelle", cost: 30, experimental: true,
      batterySize: "1", minCrew: 6, baseHitTN: 4, damageDice: "1/1 / 2",
      rangePenaltyInc: '12"', mount: "Fixed Frame",
      specialRules: ["Powerful (2)", "Reload (2)", "Siege Weapon"],
      options: []
    },
    bombard_light: {
      id: "bombard_light", name: "Bombard, Light", cost: 25, experimental: true,
      batterySize: "1–2", minCrew: 1, baseHitTN: 5, damageDice: "1/1 / —",
      rangePenaltyInc: '12"', mount: "Fixed Frame",
      specialRules: ["Siege Weapon", "Single Fire"],
      options: []
    },
    bombard_medium: {
      id: "bombard_medium", name: "Bombard, Medium", cost: 35, experimental: true,
      batterySize: "1–2", minCrew: 1, baseHitTN: 5, damageDice: "1/2 / —",
      rangePenaltyInc: '18"', mount: "Fixed Frame",
      specialRules: ["Siege Weapon", "Single Fire"],
      options: []
    },
    bombard_heavy: {
      id: "bombard_heavy", name: "Bombard, Heavy", cost: 40, experimental: true,
      batterySize: "1", minCrew: 1, baseHitTN: 6, damageDice: "1/3 / —",
      rangePenaltyInc: '24"', mount: "Fixed Frame",
      specialRules: ["Siege Weapon", "Single Fire"],
      options: []
    }
  },

  // ============================================================
  // SHIPS (Sea Battles)
  // ============================================================
  ships: {
    cockboat: {
      id: "cockboat", name: "Cockboat", cost: 3,
      topSpeed: '3"', windward: '-1"', turn: '3"', draft: "—", size: 1, hullSave: "7+",
      sailSettings: '3" / 0" / A',
      specialRules: ["Boat", "Oars (4)", "Light Rigging"],
      options: [{ name: "Top Castle", cost: 5 }]
    },
    cog: {
      id: "cog", name: "Cog", cost: 14,
      topSpeed: '4"', windward: '-2"', turn: '3"', draft: 7, size: 2, hullSave: "4+",
      sailSettings: '4" / 3" / 2" / 0" / A',
      specialRules: ["Single Square Sail", "Sterncastle", "Tinderbox (1)"],
      options: [{ name: "Top Castle", cost: 5 }]
    },
    balinger: {
      id: "balinger", name: "Balinger", cost: 16,
      topSpeed: '4"', windward: '-2"', turn: '3"/4"', draft: 5, size: 2, hullSave: "5+",
      sailSettings: '4" / 3" / 2" / 0" / A',
      specialRules: ["Single Square Sail", "Oars (3)", "Sterncastle", "Tinderbox (1)"],
      options: [{ name: "Top Castle", cost: 5 }]
    },
    barge: {
      id: "barge", name: "Barge", cost: 18,
      topSpeed: '4"', windward: '-2"', turn: '2"/4"', draft: 6, size: 3, hullSave: "5+",
      sailSettings: '4" / 3" / 2" / 0" / A',
      specialRules: ["Single Square Sail", "Oars (3)", "Castles", "Tinderbox (1)"],
      options: [{ name: "Top Castle", cost: 5 }]
    },
    roundship: {
      id: "roundship", name: "Roundship", cost: 21,
      topSpeed: '4"', windward: '-2"', turn: '3"', draft: 7, size: 3, hullSave: "4+",
      sailSettings: '4" / 3" / 2" / 0" / A',
      specialRules: ["Single Square Sail", "Castles", "Tinderbox (1)"],
      options: [{ name: "Top Castle", cost: 5 }]
    }
  },

  // ============================================================
  // CHARACTERS
  // ============================================================
  characters: {
    banner_bearer: {
      id: "banner_bearer", name: "Banner Bearer", cost: 7,
      restrictions: "Retinues Only, Max 1 per Company",
      allowedUnitTypes: ["retinue"],
      specialRules: ["Inspiring", "Banner"],
      commandPoints: 0, commandRange: null
    },
    grizzled_veteran: {
      id: "grizzled_veteran", name: "Grizzled Veteran", cost: 9,
      restrictions: "Max 1 per 100 Force Points",
      allowedUnitTypes: ["any"],
      specialRules: ["Tough", "Battle Hardened"],
      commandPoints: 0, commandRange: null
    },
    knight_bachelor: {
      id: "knight_bachelor", name: "Knight Bachelor", cost: 5,
      restrictions: "Non-retinue units only, Max 1 per Company",
      allowedUnitTypes: ["non_retinue"],
      specialRules: ["Prize", "Prowess"],
      commandPoints: 0, commandRange: null
    },
    musician: {
      id: "musician", name: "Musician", cost: 3,
      restrictions: "Retinues Only, Max 1 per Company",
      allowedUnitTypes: ["retinue"],
      specialRules: ["No LoS needed for CP. Command Range doubled."],
      commandPoints: 0, commandRange: null
    },
    ships_constable: {
      id: "ships_constable", name: "Ship's Constable", cost: 3,
      restrictions: "Mariners and Able Seamen only, Sea Battles Only, Max 1 per Ship",
      allowedUnitTypes: ["mariners", "able_seamen"],
      specialRules: ["Ship's Master"],
      commandPoints: 1, commandRange: '4"'
    },
    vintenar: {
      id: "vintenar", name: "Vintenar", cost: 5,
      restrictions: "Any unit armed with bows, war bows, or crossbows. Max 1 per Company.",
      allowedUnitTypes: ["archers", "archers_english", "archers_english_veteran", "archers_welsh", "crossbowmen_light", "crossbowmen_heavy", "crossbowmen_genoese"],
      specialRules: ["Wanted", "Specialist (Archery)"],
      commandPoints: 1, commandRange: '6"'
    },
    // ⚗ NEW CHARACTERS
    journeyman_gunner: {
      id: "journeyman_gunner", name: "Journeyman Gunner", cost: 2,
      experimental: true,
      restrictions: "Footmen, Veteran Footmen, and Cannon Crew only. Free option for Cannon Crew.",
      allowedUnitTypes: ["footmen", "veteran_footmen", "cannon_crew"],
      specialRules: ["Gunner"],
      commandPoints: 0, commandRange: null
    },
    master_gunner: {
      id: "master_gunner", name: "Master Gunner", cost: 5,
      experimental: true,
      restrictions: "Footmen, Veteran Footmen, and Cannon Crew only. Max 1 per Company.",
      allowedUnitTypes: ["footmen", "veteran_footmen", "cannon_crew"],
      specialRules: ["Gunner, Master"],
      commandPoints: 0, commandRange: null
    }
  },

  // ============================================================
  // FACTIONS
  // ⚗ France gains new "Well Armed Man-at-Arms" faction rule
  // ============================================================
  factions: {
    england_wales_ireland: {
      id: "england_wales_ireland", name: "England, Wales, & Ireland",
      description: "The armies of England, Wales, and Ireland across the Hundred Years' War.",
      specialRules: [
        { id: "for_england", name: "For England and Saint George!", description: "Units in this faction gain the Discipline special rule.", cost: 0 },
        { id: "order_of_the_garter", name: "Order of the Garter", description: "(+5 FP, Noble and Magnate Leaders Only): Leader gains the Patron (1) special rule.", cost: 5, restriction: "Noble and Magnate Leaders Only" }
      ],
      companyLists: ["english_army_crecy", "english_army_scotland", "english_army_agincourt"]
    },
    france: {
      id: "france", name: "France",
      description: "The most Christian kingdom — covering a wide array of regional forces and allies.",
      specialRules: [
        { id: "oriflamme", name: "Oriflamme", description: "Banner bearers may carry the sacred Oriflamme, applying the No Quarter rule even if the bearer is eliminated.", cost: 0 },
        { id: "merely_peasants", name: "Merely Peasants", description: "A Heavy Cavalry unit may Charge through any friendly Feudal Levy or Mercenaries/Allies unit that is not Engaged.", cost: 0 },
        { id: "ordre_de_letoile", name: "Ordre de l'Étoile", description: "(+7 FP, Standard Noble and Magnate Leaders Only): If not Engaged when activated, will not Fall Back even if Shaken at end of activation.", cost: 7, restriction: "Standard Noble and Magnate Leaders Only" },
        // ⚗ NEW FACTION RULE
        { id: "well_armed_man_at_arms", name: "Well Armed Man-at-Arms", description: "Men-at-Arms (Afoot or Mounted) gain Plate & Mail for free. Veteran Men-at-Arms (Afoot or Mounted) also gain Full Harness for free.", cost: 0, experimental: true }
      ],
      companyLists: ["french_army_crecy", "french_army_agincourt", "french_army_orleans"]
    },
    scotland: {
      id: "scotland", name: "Scotland",
      description: "The Scots and their Auld Alliance with France.",
      specialRules: [
        { id: "schiltron", name: "Schiltron", description: "Pikemen may Brace for one fewer action. Pikemen charged by Heavy Cavalry while Braced reduce the Melee Save penalty by one (min. 0).", cost: 0 },
        { id: "guardian_of_scotland", name: "Guardian of Scotland", description: "A standard Leader may take this to gain Inspiring. If retinue has a Banner Bearer, the Banner gains Very Inspiring.", cost: 0 }
      ],
      companyLists: ["scottish_wars_independence", "scottish_raiders", "scottish_1419"]
    },
    spanish_kingdoms: {
      id: "spanish_kingdoms", name: "Spanish Kingdoms",
      description: "The kingdoms of the Iberian Peninsula — Castilla, Aragon, and Navarre.",
      specialRules: [
        { id: "prized_mounts", name: "Prized Mounts", description: "Units with the Mounted special rule add 1\" to Move actions as part of a Charge or Defensive Reaction: Evade.", cost: 0 },
        { id: "orden_de_la_banda", name: "Orden de la Banda", description: "(+6 FP): A standard Leader may take this upgrade to gain the Hard Chargers special rule.", cost: 6 }
      ],
      companyLists: ["forces_pedro", "forces_enrique"]
    },
    unaligned: {
      id: "unaligned", name: "Unaligned",
      description: "Mercenaries, Free Companies, and pirates who fight for coin rather than crown.",
      specialRules: [
        { id: "no_allegiance", name: "No Allegiance", description: "The Leader's retinue may not take the Banner Bearer upgrade.", cost: 0 }
      ],
      companyLists: ["free_company", "routiers", "pirate_merchant_crew"]
    }
  },

  // ============================================================
  // COMPANY LISTS — with experimental artillery additions
  // ============================================================
  companyLists: {

    // ─── ENGLAND ────────────────────────────────────────────────
    english_army_crecy: {
      id: "english_army_crecy",
      name: "English Army in France, Crecy to Poitiers",
      subtitle: "1345–56", faction: "england_wales_ireland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "edward_black_prince"],
      mainBattle: ["archers_english", "footmen_spearmen", "cannon_crew"],
      vanguard: ["men_at_arms_afoot", "footmen_gascon", "veteran_footmen_gascon", "archers_welsh"],
      reserve: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted", "men_at_arms_mounted", "archers_english_veteran", "handgunners"],
      // ⚗ Artillery additions
      artillery: ["pot_de_fer"],
      artilleryLimits: { pot_de_fer: 1, cannon_crew: "1 per cannon" },
      specialRules: [{ name: "Chevauchée", description: "This Company may add +2 to their roll when determining the attacker." }],
      notes: "*Footmen (Spearmen) may not take the Polearms upgrade. ⚗ Handgunners (Reserve, limit 1) · Pot-de-Fer (limit 1) · Cannon Crew (Main Battle, 1 per cannon)"
    },

    english_army_scotland: {
      id: "english_army_scotland",
      name: "English Army in Scotland",
      subtitle: "Bannockburn to Otterburn", faction: "england_wales_ireland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "henry_hotspur"],
      mainBattle: ["footmen_spearmen", "pikemen", "archers"],
      vanguard: ["men_at_arms_afoot", "men_at_arms_mounted", "archers_english", "archers_welsh", "hobelars"],
      reserve: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted"],
      artillery: [],
      specialRules: [
        { name: "Chevauchée", description: "This Company may add +2 to their roll when determining the attacker." },
        { name: "Hereditary Enemy", description: "Units in this Company have Hatred (Scottish)." }
      ],
      notes: "*Footmen (Spearmen) may not take the Polearms upgrade."
    },

    english_army_agincourt: {
      id: "english_army_agincourt",
      name: "English Army in France, Agincourt to Orléans",
      subtitle: "1415–1444", faction: "england_wales_ireland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "henry_v"],
      mainBattle: ["archers_english", "archers_welsh", "cannon_crew"],
      vanguard: ["men_at_arms_afoot", "archers_english_veteran", "footmen_burgundian", "veteran_footmen_burgundian"],
      reserve: ["vet_men_at_arms_afoot", "men_at_arms_mounted", "vet_men_at_arms_mounted", "handgunners"],
      // ⚗ Artillery additions
      artillery: ["pot_de_fer"],
      artilleryLimits: { pot_de_fer: 1, cannon_crew: "1 per cannon" },
      specialRules: [],
      notes: "**Burgundian units have the Reluctant Allies special rule. ⚗ Handgunners (Reserve, limit 1) · Pot-de-Fer (limit 1) · Cannon Crew (Main Battle, 1 per cannon)"
    },

    // ─── FRANCE ─────────────────────────────────────────────────
    french_army_crecy: {
      id: "french_army_crecy",
      name: "French Army, Crecy to Poitiers",
      subtitle: "1345–56", faction: "france",
      availableLeaders: ["magnate", "noble", "knight_banneret", "bertrand_du_guesclin", "geoffroi_de_charny"],
      mainBattle: ["men_at_arms_mounted", "crossbowmen_genoese", "crossbowmen_light", "feudal_levy", "cannon_crew"],
      vanguard: ["men_at_arms_afoot", "esquires", "footmen", "vet_men_at_arms_mounted"],
      reserve: ["vet_men_at_arms_afoot", "handgunners"],
      // ⚗ Artillery additions
      artillery: ["pot_de_fer"],
      artilleryLimits: { pot_de_fer: 1, cannon_crew: "1 per cannon" },
      specialRules: [],
      notes: "*Genoese Crossbowmen have the Mercenaries special rule. ⚗ Handgunners (Reserve, limit 1) · Pot-de-Fer (limit 1) · Cannon Crew (Main Battle, 1 per cannon)"
    },

    french_army_agincourt: {
      id: "french_army_agincourt",
      name: "French Army, Agincourt to Orléans",
      subtitle: "1415–1444", faction: "france",
      availableLeaders: ["magnate", "noble", "knight_banneret"],
      mainBattle: ["men_at_arms_afoot", "men_at_arms_mounted", "crossbowmen_light", "feudal_levy"],
      vanguard: ["vet_men_at_arms_afoot", "esquires", "footmen", "veteran_footmen", "crossbowmen_heavy", "vet_men_at_arms_mounted"],
      reserve: ["vet_men_at_arms_mounted", "handgunners", "handgunners_burgundian"],
      // ⚗ Artillery (implied by faction list)
      artillery: [],
      specialRules: [],
      notes: "*Veteran Men-at-Arms, Mounted as Vanguard are Burgundians (Reluctant Allies). ⚗ Handgunners + Burgundian Mercenary Handgunners available."
    },

    french_army_orleans: {
      id: "french_army_orleans",
      name: "French Army, Orléans and Loire Campaign",
      subtitle: "1428–1429", faction: "france",
      availableLeaders: ["magnate", "noble", "knight_banneret", "joan_of_arc"],
      mainBattle: ["men_at_arms_afoot", "crossbowmen_heavy", "crossbowmen_light", "footmen", "feudal_levy"],
      vanguard: ["men_at_arms_mounted", "esquires", "galloglass", "archers", "vet_men_at_arms_mounted", "veteran_footmen"],
      reserve: ["vet_men_at_arms_mounted", "vet_men_at_arms_afoot", "handgunners", "handgunners_burgundian"],
      artillery: [],
      specialRules: [],
      notes: "⚠ Joan of Arc requires a Noble retinue. ⚗ Handgunners + Burgundian Mercenary Handgunners available."
    },

    // ─── SCOTLAND ───────────────────────────────────────────────
    scottish_wars_independence: {
      id: "scottish_wars_independence",
      name: "Scottish Army, Wars of Independence",
      subtitle: "", faction: "scotland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "james_douglas", "robert_the_bruce"],
      mainBattle: ["pikemen", "galloglass", "archers"],
      vanguard: ["men_at_arms_mounted", "vet_men_at_arms_afoot", "men_at_arms_afoot"],
      reserve: ["vet_men_at_arms_mounted"],
      artillery: [],
      specialRules: [{ name: "Hereditary Enemy", description: "Units in this Company have Hatred (English)." }]
    },

    scottish_raiders: {
      id: "scottish_raiders",
      name: "Scottish Raiders",
      subtitle: "Bannockburn to Otterburn", faction: "scotland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "james_douglas"],
      mainBattle: ["galloglass", "kern", "footmen", "archers", "pikemen"],
      vanguard: ["hobelars", "men_at_arms_mounted", "men_at_arms_afoot"],
      reserve: ["vet_men_at_arms_mounted", "vet_men_at_arms_afoot"],
      artillery: [],
      specialRules: [{ name: "Hereditary Enemy", description: "Units in this Company have Hatred (English)." }]
    },

    scottish_1419: {
      id: "scottish_1419",
      name: "Scottish Army, 1419 French Expedition",
      subtitle: "", faction: "scotland",
      availableLeaders: ["magnate", "noble", "knight_banneret", "james_douglas", "john_stewart_darnley"],
      mainBattle: ["galloglass", "archers", "pikemen"],
      vanguard: ["men_at_arms_mounted", "men_at_arms_afoot"],
      reserve: ["vet_men_at_arms_mounted", "vet_men_at_arms_afoot"],
      artillery: [],
      specialRules: [{ name: "Hereditary Enemy", description: "Units in this Company have Hatred (English)." }]
    },

    // ─── SPANISH KINGDOMS ───────────────────────────────────────
    forces_pedro: {
      id: "forces_pedro",
      name: "Forces of Pedro de Castilla",
      subtitle: "Castilian Civil War, 1351–1369", faction: "spanish_kingdoms",
      availableLeaders: ["magnate", "noble", "knight_banneret", "pedro_de_castilla"],
      mainBattle: ["men_at_arms_afoot", "footmen_spearmen", "crossbowmen_light", "footmen"],
      vanguard: ["vet_men_at_arms_afoot", "men_at_arms_mounted", "veteran_footmen_spearmen", "footmen", "archers_english"],
      reserve: ["vet_men_at_arms_mounted", "archers_english_veteran"],
      artillery: [],
      specialRules: [],
      notes: "*Footmen/Veteran Footmen (Spearmen) may not take Polearms. **English units have the Mercenaries special rule."
    },

    forces_enrique: {
      id: "forces_enrique",
      name: "Forces of Enrique de Trastámara",
      subtitle: "Castilian Civil War, 1351–1369", faction: "spanish_kingdoms",
      availableLeaders: ["magnate", "noble", "knight_banneret", "enrique_de_trastamara"],
      mainBattle: ["men_at_arms_mounted", "jinetes", "footmen_spearmen", "slingers", "crossbowmen_light"],
      vanguard: ["vet_men_at_arms_mounted", "men_at_arms_afoot", "veteran_footmen", "crossbowmen_heavy"],
      reserve: ["vet_men_at_arms_afoot", "men_at_arms_afoot"],
      artillery: [],
      specialRules: [],
      notes: "*Footmen (Spearmen) may not take Polearms. **Men-at-Arms Afoot, Veteran Footmen, Heavy Crossbowmen in Vanguard are French (Mercenaries)."
    },

    // ─── UNALIGNED ──────────────────────────────────────────────
    free_company: {
      id: "free_company", name: "Free Company",
      subtitle: "", faction: "unaligned",
      availableLeaders: ["noble", "knight_banneret"],
      mainBattle: ["footmen", "veteran_footmen", "crossbowmen_light"],
      vanguard: ["men_at_arms_mounted", "men_at_arms_afoot", "archers", "crossbowmen_heavy", "crossbowmen_genoese"],
      reserve: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted", "archers_english", "galloglass", "handgunners", "handgunners_burgundian"],
      artillery: [],
      specialRules: [{ name: "No Allegiance", description: "The Leader's retinue may not take the Banner Bearer upgrade." }],
      notes: "*May only include ONE type of: Genoese Crossbowmen, English Archers, or Galloglass. ⚗ Handgunners + Burgundian Mercenary Handgunners available."
    },

    routiers: {
      id: "routiers", name: "Routiers",
      subtitle: "", faction: "unaligned",
      availableLeaders: ["knight_banneret"],
      mainBattle: ["footmen", "archers", "crossbowmen_light"],
      vanguard: ["veteran_footmen", "men_at_arms_mounted", "men_at_arms_afoot"],
      reserve: ["vet_men_at_arms_afoot", "vet_men_at_arms_mounted", "crossbowmen_heavy"],
      artillery: [],
      specialRules: [
        { name: "Profiteers", description: "All units have the Gold Not Glory special rule." },
        { name: "Outlaw", description: "The Leader gains the Wanted special rule." }
      ]
    },

    pirate_merchant_crew: {
      id: "pirate_merchant_crew", name: "Pirate/Merchant Crew",
      subtitle: "", faction: "unaligned",
      availableLeaders: ["noble", "knight_banneret", "john_crabbe"],
      mainBattle: ["mariners", "footmen", "crossbowmen_light"],
      vanguard: ["footmen", "able_seamen", "crossbowmen_heavy", "archers", "ships_boys"],
      reserve: ["men_at_arms_afoot", "vet_men_at_arms_afoot"],
      artillery: [],
      specialRules: [{ name: "Bausans", description: "During setup, a player may choose to apply the Bausans special rule." }]
    }
  }
};
