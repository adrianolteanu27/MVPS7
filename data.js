// data.js — MVPS Director universe + preset data

const MVPS_DATA = {
  // ------------- UNIVERSES -------------

  universes: [
    { id: "arena-kinetics", label: "Arena Kinetics (1v1 Combat)" },
    { id: "mythic-brutality", label: "Mythic Brutality (Force / Resistance)" },
    { id: "eikon-war", label: "Eikon War (Summoned Colossus Battles)" },
    { id: "wild-hunt-grit", label: "Wild Hunt Grit (Monster Frontier)" },
    { id: "ashen-trials", label: "Ashen Trials (Soulslike Ordeals)" },
    { id: "relic-pursuit", label: "Relic Pursuit (Cinematic Treasure Hunt)" },
    { id: "blood-tournament", label: "Blood Tournament (Fatal Arena)" },
    { id: "noir-vigil", label: "Noir Vigil (Urban Vigilante)" },
    { id: "sky-palatine", label: "Sky Palatine (Skybound Palaces)" },
    { id: "umbral-crusade", label: "Umbral Crusade (Holy vs Void)" }
  ],

  // ------------- PRESETS (10 per universe) -------------

  presets: [
    // ARENA KINETICS
    {
      id: "ak-ranked-opener",
      universeId: "arena-kinetics",
      label: "Ranked Opener",
      description: "First round of a tense PvP match under bright lights."
    },
    {
      id: "ak-grudge-rematch",
      universeId: "arena-kinetics",
      label: "Grudge Rematch",
      description: "Old rivals meet again with unfinished business."
    },
    {
      id: "ak-tournament-final",
      universeId: "arena-kinetics",
      label: "Tournament Final",
      description: "Championship bout with roaring crowd and high stakes."
    },
    {
      id: "ak-dojo-trial",
      universeId: "arena-kinetics",
      label: "Dojo Trial",
      description: "Quiet, honour-focused spar in a classic dojo."
    },
    {
      id: "ak-rain-street-runback",
      universeId: "arena-kinetics",
      label: "Rain Street Runback",
      description: "Grimy neon street rematch under heavy rain."
    },
    {
      id: "ak-cage-night",
      universeId: "arena-kinetics",
      label: "Cage Night",
      description: "Close-quarters cage fight with nowhere to run."
    },
    {
      id: "ak-rooftop-midnight",
      universeId: "arena-kinetics",
      label: "Rooftop Midnight",
      description: "High-rise rooftop duel with city skyline danger."
    },
    {
      id: "ak-gym-sparring",
      universeId: "arena-kinetics",
      label: "Gym Sparring",
      description: "Low-key sparring match in a quiet training gym."
    },
    {
      id: "ak-exhibition-showcase",
      universeId: "arena-kinetics",
      label: "Exhibition Showcase",
      description: "Stylish show-off fight for the crowd."
    },
    {
      id: "ak-match-point",
      universeId: "arena-kinetics",
      label: "Match Point Round",
      description: "Final deciding round; winner takes everything."
    },

    // MYTHIC BRUTALITY
    {
      id: "mb-siege-courtyard",
      universeId: "mythic-brutality",
      label: "Siege Courtyard",
      description: "Heavy warrior breaching a fortified mythic courtyard."
    },
    {
      id: "mb-bridge-of-chains",
      universeId: "mythic-brutality",
      label: "Bridge of Chains",
      description: "Combat on a suspended chain-bridge over abyss."
    },
    {
      id: "mb-gate-of-iron",
      universeId: "mythic-brutality",
      label: "Gate of Iron",
      description: "Guardian stands before a sealed titan gate."
    },
    {
      id: "mb-statue-hall",
      universeId: "mythic-brutality",
      label: "Statue Hall Ambush",
      description: "Silent stone giants hide lurking threats."
    },
    {
      id: "mb-arena-of-bones",
      universeId: "mythic-brutality",
      label: "Arena of Bones",
      description: "Circular pit of broken armour and old legends."
    },
    {
      id: "mb-cliffstorm-duel",
      universeId: "mythic-brutality",
      label: "Cliffstorm Duel",
      description: "Warriors clash on a cliff in roaring storm."
    },
    {
      id: "mb-catacomb-altar",
      universeId: "mythic-brutality",
      label: "Catacomb Altar",
      description: "Ritual platform deep underground, lit by embers."
    },
    {
      id: "mb-citadel-throne",
      universeId: "mythic-brutality",
      label: "Citadel Throne Room",
      description: "Final judgement in a ruined throne hall."
    },
    {
      id: "mb-ruined-colossus",
      universeId: "mythic-brutality",
      label: "Ruined Colossus",
      description: "Combat at the feet of a fallen stone titan."
    },
    {
      id: "mb-final-verdict",
      universeId: "mythic-brutality",
      label: "Final Verdict",
      description: "Last confrontation that decides the fate of the realm."
    },

    // EIKON WAR
    {
      id: "ew-village-assault",
      universeId: "eikon-war",
      label: "Village Assault",
      description: "Eikon power flares as a village is caught between forces."
    },
    {
      id: "ew-field-of-titans",
      universeId: "eikon-war",
      label: "Field of Titans",
      description: "Colossal beings clash over a shattered battlefield."
    },
    {
      id: "ew-castle-summoning",
      universeId: "eikon-war",
      label: "Castle Summoning",
      description: "A summoner calls an Eikon above a fortress."
    },
    {
      id: "ew-sky-rift",
      universeId: "eikon-war",
      label: "Sky Rift Clash",
      description: "Eikons tear open the sky itself during battle."
    },
    {
      id: "ew-harbour-siege",
      universeId: "eikon-war",
      label: "Harbour Siege",
      description: "Ships and titans collide near a burning harbour."
    },
    {
      id: "ew-forest-wake",
      universeId: "eikon-war",
      label: "Forest Wake",
      description: "Eikon awakening twists the forest around it."
    },
    {
      id: "ew-mountain-oath",
      universeId: "eikon-war",
      label: "Mountain Oath",
      description: "Eikon duel atop a sacred peak."
    },
    {
      id: "ew-city-shatter",
      universeId: "eikon-war",
      label: "City Shatter",
      description: "Urban skyline fractures under Eikon impact."
    },
    {
      id: "ew-dominion-front",
      universeId: "eikon-war",
      label: "Dominion Frontline",
      description: "Armies clash under towering Eikon silhouettes."
    },
    {
      id: "ew-final-summit",
      universeId: "eikon-war",
      label: "Final Summit",
      description: "Last Eikon confrontation above the clouds."
    },

    // WILD HUNT GRIT
    {
      id: "wh-border-village",
      universeId: "wild-hunt-grit",
      label: "Border Village Contract",
      description: "Monster hunter rides into a superstitious frontier town."
    },
    {
      id: "wh-mist-swamp",
      universeId: "wild-hunt-grit",
      label: "Mist Swamp Stalk",
      description: "Stalking a creature through thick, cursed fog."
    },
    {
      id: "wh-forest-ambush",
      universeId: "wild-hunt-grit",
      label: "Forest Ambush",
      description: "Monster strikes between crooked trees and lanterns."
    },
    {
      id: "wh-ruined-watchtower",
      universeId: "wild-hunt-grit",
      label: "Ruined Watchtower",
      description: "Hunt culminates atop a broken stone tower."
    },
    {
      id: "wh-field-at-dawn",
      universeId: "wild-hunt-grit",
      label: "Field at Dawn",
      description: "Duel in long grass under pale sunrise."
    },
    {
      id: "wh-cave-lair",
      universeId: "wild-hunt-grit",
      label: "Cave Lair",
      description: "Narrow cavern with bioluminescent fungi and a cornered beast."
    },
    {
      id: "wh-river-crossing",
      universeId: "wild-hunt-grit",
      label: "River Crossing",
      description: "Fight on slick rocks and shallow rapids."
    },
    {
      id: "wh-burned-hamlet",
      universeId: "wild-hunt-grit",
      label: "Burned Hamlet",
      description: "Ashes and embers expose the monster's trail."
    },
    {
      id: "wh-hall-of-contracts",
      universeId: "wild-hunt-grit",
      label: "Hall of Contracts",
      description: "Quiet moment of payment and consequence."
    },
    {
      id: "wh-last-hunt",
      universeId: "wild-hunt-grit",
      label: "Last Hunt",
      description: "Final, legendary contract of the hunter's career."
    },

    // ASHEN TRIALS
    {
      id: "at-fog-gate",
      universeId: "ashen-trials",
      label: "Fog Gate",
      description: "Warrior steps through a glowing fog gate into danger."
    },
    {
      id: "at-ashen-courtyard",
      universeId: "ashen-trials",
      label: "Ashen Courtyard",
      description: "Slow, punishing duel in a grey-stained courtyard."
    },
    {
      id: "at-bridge-crossing",
      universeId: "ashen-trials",
      label: "Trial Bridge",
      description: "Narrow bridge with certain death below."
    },
    {
      id: "at-roofline-rush",
      universeId: "ashen-trials",
      label: "Roofline Rush",
      description: "Relentless fight across sloped palace roofs."
    },
    {
      id: "at-cathedral-heart",
      universeId: "ashen-trials",
      label: "Cathedral Heart",
      description: "Trial against a towering foe beneath stained glass."
    },
    {
      id: "at-undercity-tunnels",
      universeId: "ashen-trials",
      label: "Undercity Tunnels",
      description: "Lantern light and tight spaces punish mistakes."
    },
    {
      id: "at-boss-arena",
      universeId: "ashen-trials",
      label: "Boss Arena",
      description: "Circular trial space designed purely for the fight."
    },
    {
      id: "at-elevator-descent",
      universeId: "ashen-trials",
      label: "Elevator Descent",
      description: "Moving arena plunging deeper during the battle."
    },
    {
      id: "at-flooded-crypt",
      universeId: "ashen-trials",
      label: "Flooded Crypt",
      description: "Shallow water reflects slow, precise combat."
    },
    {
      id: "at-final-trial",
      universeId: "ashen-trials",
      label: "Final Trial",
      description: "Last, brutal test that demands perfection."
    },

    // RELIC PURSUIT
    {
      id: "rp-river-run",
      universeId: "relic-pursuit",
      label: "River Run Chase",
      description: "Boat chase toward a jungle-cloaked ruin."
    },
    {
      id: "rp-temple-entry",
      universeId: "relic-pursuit",
      label: "Temple Entry",
      description: "Treasure hunter unlocks the outer gate of an ancient temple."
    },
    {
      id: "rp-trap-hallway",
      universeId: "relic-pursuit",
      label: "Trap Hallway",
      description: "Dart traps and falling tiles test timing."
    },
    {
      id: "rp-bridge-collapse",
      universeId: "relic-pursuit",
      label: "Bridge Collapse",
      description: "Rope bridge gives way over a deep chasm."
    },
    {
      id: "rp-relic-chamber",
      universeId: "relic-pursuit",
      label: "Relic Chamber",
      description: "Central chamber with glowing relic on pedestal."
    },
    {
      id: "rp-guardian-awake",
      universeId: "relic-pursuit",
      label: "Guardian Awakening",
      description: "Stone or spectral guardian awakens around the relic."
    },
    {
      id: "rp-lava-escape",
      universeId: "relic-pursuit",
      label: "Lava Escape",
      description: "Temple collapses into magma as escape run begins."
    },
    {
      id: "rp-cliffside-climb",
      universeId: "relic-pursuit",
      label: "Cliffside Climb",
      description: "Vertical escape up crumbling cliff walls."
    },
    {
      id: "rp-airfield-getaway",
      universeId: "relic-pursuit",
      label: "Airfield Getaway",
      description: "Scramble to reach a plane or boat with the relic."
    },
    {
      id: "rp-quiet-epilogue",
      universeId: "relic-pursuit",
      label: "Quiet Epilogue",
      description: "Relic rests in a new, ambiguous home."
    },

    // BLOOD TOURNAMENT
    {
      id: "bt-initiation-arena",
      universeId: "blood-tournament",
      label: "Initiation Arena",
      description: "New fighter enters a brutal, fatal tournament."
    },
    {
      id: "bt-blade-pit",
      universeId: "blood-tournament",
      label: "Blade Pit",
      description: "Spiked floor and ringed blades amplify danger."
    },
    {
      id: "bt-fire-circle",
      universeId: "blood-tournament",
      label: "Circle of Fire",
      description: "Ring of flames closes in around combatants."
    },
    {
      id: "bt-chain-stage",
      universeId: "blood-tournament",
      label: "Chain Stage",
      description: "Hanging chains and hooks define the arena."
    },
    {
      id: "bt-blood-sand",
      universeId: "blood-tournament",
      label: "Blood Sand",
      description: "Sand darkened by countless previous fights."
    },
    {
      id: "bt-observer-box",
      universeId: "blood-tournament",
      label: "Observer Box",
      description: "Elites watch from above, shaping stakes."
    },
    {
      id: "bt-trap-floor",
      universeId: "blood-tournament",
      label: "Trap Floor Arena",
      description: "Moving plates and hidden spikes punish missteps."
    },
    {
      id: "bt-iron-gates",
      universeId: "blood-tournament",
      label: "Iron Gates",
      description: "Multiple fighters released from gates at once."
    },
    {
      id: "bt-boss-champion",
      universeId: "blood-tournament",
      label: "Champion Fight",
      description: "Final showdown with the reigning champion."
    },
    {
      id: "bt-last-survivor",
      universeId: "blood-tournament",
      label: "Last Survivor",
      description: "Aftermath and decision of freedom or rulership."
    },

    // NOIR VIGIL
    {
      id: "nv-alley-patrol",
      universeId: "noir-vigil",
      label: "Alley Patrol",
      description: "Vigilante prowls rain-slick alleys at night."
    },
    {
      id: "nv-rooftop-watch",
      universeId: "noir-vigil",
      label: "Rooftop Watch",
      description: "Silhouette against neon skyline, scanning streets."
    },
    {
      id: "nv-dockside-meet",
      universeId: "noir-vigil",
      label: "Dockside Meet",
      description: "Suspicious exchange near dark water and shipping containers."
    },
    {
      id: "nv-parking-garage",
      universeId: "noir-vigil",
      label: "Parking Garage Ambush",
      description: "Multi-level cat-and-mouse with car shadows."
    },
    {
      id: "nv-club-entry",
      universeId: "noir-vigil",
      label: "Night Club Entry",
      description: "Vigilante enters a crowded, neon-lit club."
    },
    {
      id: "nv-subway-fight",
      universeId: "noir-vigil",
      label: "Subway Fight",
      description: "Tense brawl in dim train and platform light."
    },
    {
      id: "nv-warehouse-raid",
      universeId: "noir-vigil",
      label: "Warehouse Raid",
      description: "Crates, catwalks and spotlights frame the takedown."
    },
    {
      id: "nv-interrogation-room",
      universeId: "noir-vigil",
      label: "Interrogation Room",
      description: "Harsh overhead light and slow, psychological pressure."
    },
    {
      id: "nv-city-overlook",
      universeId: "noir-vigil",
      label: "City Overlook",
      description: "Quiet moment of watchfulness above the sprawl."
    },
    {
      id: "nv-final-cleanup",
      universeId: "noir-vigil",
      label: "Final Cleanup",
      description: "Last night of this campaign; crime map cleared."
    },

    // SKY PALATINE
    {
      id: "sp-bridge-of-clouds",
      universeId: "sky-palatine",
      label: "Bridge of Clouds",
      description: "Causeway between floating palaces and sky gardens."
    },
    {
      id: "sp-throne-terrace",
      universeId: "sky-palatine",
      label: "Throne Terrace",
      description: "Open-air throne platform above the clouds."
    },
    {
      id: "sp-sky-dock",
      universeId: "sky-palatine",
      label: "Sky Dock",
      description: "Airship dock clinging to palace edge."
    },
    {
      id: "sp-hanging-gardens",
      universeId: "sky-palatine",
      label: "Hanging Gardens",
      description: "Lush vertical gardens spilling into the sky."
    },
    {
      id: "sp-glass-walkway",
      universeId: "sky-palatine",
      label: "Glass Walkway",
      description: "Transparent corridor with sky underfoot."
    },
    {
      id: "sp-orbital-sanctum",
      universeId: "sky-palatine",
      label: "Orbital Sanctum",
      description: "Spherical, rotating chamber with celestial view."
    },
    {
      id: "sp-battle-balcony",
      universeId: "sky-palatine",
      label: "Battle Balcony",
      description: "Duel on a long balcony with minimal railings."
    },
    {
      id: "sp-falling-cascade",
      universeId: "sky-palatine",
      label: "Falling Cascade",
      description: "Waterfall pouring from palace into the void."
    },
    {
      id: "sp-sun-gate",
      universeId: "sky-palatine",
      label: "Sun Gate",
      description: "Solar-lit gate at highest point of palace."
    },
    {
      id: "sp-skyline-finale",
      universeId: "sky-palatine",
      label: "Skyline Finale",
      description: "Final confrontation across multiple sky platforms."
    },

    // UMBRAL CRUSADE
    {
      id: "uc-church-front",
      universeId: "umbral-crusade",
      label: "Church Frontline",
      description: "Holy warriors push against encroaching shadow at church steps."
    },
    {
      id: "uc-crypt-breach",
      universeId: "umbral-crusade",
      label: "Crypt Breach",
      description: "Void pushes out through cracked crypt doors."
    },
    {
      id: "uc-sanctum-duel",
      universeId: "umbral-crusade",
      label: "Sanctum Duel",
      description: "One-on-one clash in a glowing sanctum."
    },
    {
      id: "uc-void-rift",
      universeId: "umbral-crusade",
      label: "Void Rift",
      description: "Tear between light and shadow in midair."
    },
    {
      id: "uc-bastion-wall",
      universeId: "umbral-crusade",
      label: "Bastion Wall",
      description: "Defensive line along fortress walls at dusk."
    },
    {
      id: "uc-candle-procession",
      universeId: "umbral-crusade",
      label: "Candle Procession",
      description: "Slow march of candles through darkened streets."
    },
    {
      id: "uc-cathedral-square",
      universeId: "umbral-crusade",
      label: "Cathedral Square",
      description: "Light-circle in a dark city plaza."
    },
    {
      id: "uc-desolate-field",
      universeId: "umbral-crusade",
      label: "Desolate Field",
      description: "Crusaders and void creatures clash in empty plain."
    },
    {
      id: "uc-spire-top",
      universeId: "umbral-crusade",
      label: "Spire Top",
      description: "Final confrontation atop cathedral spire."
    },
    {
      id: "uc-dawn-clearing",
      universeId: "umbral-crusade",
      label: "Dawn Clearing",
      description: "Last pockets of shadow vanish in first light."
    }
  ],

  // ------------- GENERATORS -------------

  generators: [
    { id: "meta", label: "Meta (Text → Video)" },
    { id: "grok", label: "Grok" },
    { id: "veo3", label: "Veo 3" },
    { id: "kling", label: "Kling" }
  ],

  // ------------- VISUAL FAMILIES (10 per universe) -------------

  visualFamiliesByUniverse: {
    "arena-kinetics": [
      "Neon Ring",
      "Tournament Lights",
      "Dojo Clean",
      "Rain Street",
      "Cage Fight",
      "Rooftop Night",
      "Gym Sparring",
      "Underground Pit",
      "Spotlight KO",
      "Crowd Surge"
    ],
    "mythic-brutality": [
      "Siege Firelight",
      "Storm Citadel",
      "Ash Courtyard",
      "Bridge Ruin",
      "Statue Hall",
      "Catacomb Gloom",
      "Arena of Chains",
      "Gate of Iron",
      "Cliff Storm",
      "Sky Ruin"
    ],
    "eikon-war": [
      "Blazing Battlefield",
      "Storm-Torn Sky",
      "Citadel Emberlight",
      "Harbour Inferno",
      "Forest Overcharge",
      "Mountain Dawn",
      "City Breaker",
      "Volcanic Rift",
      "Nightfall Siege",
      "Eternal Eclipse"
    ],
    "wild-hunt-grit": [
      "Pale Dawn",
      "Swamp Mist",
      "Forest Gloom",
      "Lantern Gold",
      "Storm Frontier",
      "Candle Inn",
      "Blood Moon",
      "Winter Wind",
      "Border Fog",
      "Tavern Warmth"
    ],
    "ashen-trials": [
      "Grey Ash Palette",
      "Ember Glow",
      "Cathedral Cold",
      "Fog Steel",
      "Crumbling Gold",
      "Sunless Blue",
      "Torch Copper",
      "Faded Marble",
      "Deep Shadow",
      "Trial Crimson"
    ],
    "relic-pursuit": [
      "Jungle Sun",
      "Temple Dust",
      "Moss Stone",
      "River Gold",
      "Lava Ember",
      "Cave Blue",
      "Storm Escape",
      "Airfield Heat",
      "Market Colour",
      "Relic Glow"
    ],
    "blood-tournament": [
      "Arena Torchlight",
      "Crimson Sand",
      "Iron Blue",
      "Fire Rim",
      "Smoke Haze",
      "Chain Gleam",
      "Bone Ivory",
      "Spectator Glow",
      "Metal Rust",
      "Final Crimson"
    ],
    "noir-vigil": [
      "Neon Drizzle",
      "Sodium Street",
      "Subway Green",
      "Sign Glow",
      "Police Flare",
      "Office Fluorescent",
      "Warehouse Spot",
      "Moonline Rooftop",
      "Dock Fog",
      "Bar Velvet"
    ],
    "sky-palatine": [
      "Golden Sky",
      "Cloud Marble",
      "Sunset Rose",
      "Midnight Azure",
      "Crystal Glass",
      "Aurora Edge",
      "Dawn White",
      "Orbital Blue",
      "Temple Gold",
      "Stormlight Halo"
    ],
    "umbral-crusade": [
      "Candle Gold",
      "Void Indigo",
      "Stained Glass",
      "Incense Smoke",
      "Marble White",
      "Blood Velvet",
      "Ash Grey",
      "Twilight Blue",
      "Lantern Ember",
      "Dawn Break"
    ]
  },

  // ------------- GRAPHICS / STYLE LOCKS (10 per universe) -------------

  graphicsLocksByUniverse: {
    "arena-kinetics": [
      "Consistent fighter outfits, gloves and hair silhouettes",
      "Stable arena colour grade and logo design across scenes",
      "Broadcast-style key lighting and rim lights",
      "Clean silhouettes with minimal motion smear on hits",
      "Hit effects stay stylised but restrained, no messy explosions",
      "Crowd density and blur level remain consistent",
      "Mat texture and markings never change visually",
      "Ring ropes or barriers keep same thickness and material",
      "No outfit or body type drift between scenes",
      "Camera avoids extreme shake; impact reads clearly"
    ],
    "mythic-brutality": [
      "Hero armour material, colour and rune patterns never drift",
      "World lighting logic locked (fire vs moon vs storm, no random jumps)",
      "Global colour grade stays within a tight palette",
      "Lens focal length and depth-of-field behaviour remain stable",
      "Motion blur is controlled and never plastic or smeary",
      "Stone, metal and cloth textures keep same density and roughness",
      "Enemy silhouettes remain recognisable across scenes",
      "Environment architecture style is consistent (columns, arches, chains)",
      "Blood, dust and debris behave with grounded physics",
      "Hero silhouette always readable against background contrast"
    ],
    "eikon-war": [
      "Eikon scale and silhouette stay consistent relative to environment",
      "Summoner outfits and sigil designs never change",
      "Elemental VFX palette (fire, ice, lightning) locked per Eikon",
      "Destruction patterns match previous damage on terrain",
      "Clouds and skybox maintain similar density and colour temperature",
      "Particle density scales with power, not randomly per shot",
      "Armies and banners keep same colours and emblems",
      "City or fortress architecture style is stable across shots",
      "No sudden change in realism level or stylisation",
      "Eikon glow and aura intensity remain coherent over the sequence"
    ],
    "wild-hunt-grit": [
      "Monster hunter armour and gear layout never drift",
      "Horse design, tack and colour stay identical each scene",
      "Weather and sky mood progress logically, not randomly",
      "Lantern and torch colour temperature stay consistent",
      "Blood and wound appearance remain grounded and not cartoony",
      "Villager outfits and architecture keep same culture cues",
      "Monster silhouette, eyes and key features never change",
      "Environment foliage and rock style stay grounded and gritty",
      "Fog density and colour remain within one coherent range",
      "Overall grade stays subdued, not suddenly saturated"
    ],
    "ashen-trials": [
      "Player armour forms and weapon proportions stay exact",
      "Ash, dust and soot behaviour remains slow and heavy",
      "Environment materials (stone, metal, wood) share consistent wear",
      "Lighting remains low-key with sparse highlights",
      "HUD-like elements (if any) stay minimal and consistent",
      "Boss silhouettes and weapon types never morph",
      "Blood and hit sparks feel weighty and not exaggerated",
      "Fog gates and magical auras keep same texture and colour",
      "Camera float and hand-held feel remain subtle and controlled",
      "No sudden switches to cartoony or glossy rendering"
    ],
    "relic-pursuit": [
      "Relic design, colour and glow stay absolutely consistent",
      "Protagonist outfit, bag and gear never drift between shots",
      "Temple carving style and language remain unified",
      "Jungle foliage types and density remain consistent",
      "Dust, cobweb and age marks continuous in all interior shots",
      "Trap mechanisms share a coherent mechanical language",
      "Vehicle designs (boats, planes, jeeps) remain stable",
      "Water colour and clarity stay consistent per location",
      "Relic light interacts with environment in the same way",
      "Overall grade leans cinematic adventure, not hyper-cartoon"
    ],
    "blood-tournament": [
      "Combatant body types and armour pieces never morph between scenes",
      "Arena structure and size stay consistent shot to shot",
      "Blood quantity and behaviour remain coherent, not random",
      "Fire and smoke VFX share one unified style",
      "Spectator area design and density remain stable",
      "Chains, spikes and hazards keep same materials and scale",
      "Sand, dust and debris react with believable physics",
      "Trophy, banners and heraldry stay visually consistent",
      "Lighting contrast and colour remain brutal and high-impact",
      "No sudden switch from gritty to glossy rendering"
    ],
    "noir-vigil": [
      "Vigilante costume, mask and silhouette never change",
      "Neon sign fonts and colour palettes stay coherent per district",
      "Rain amount and droplet style stay consistent for a sequence",
      "City architecture and signage reflect one believable metropolis",
      "Police vehicles, logos and lights remain unified",
      "Shadows remain deep but readable; faces never become plastic",
      "Street reflections on wet surfaces keep same style",
      "Weapon and gadget designs stay grounded, no random sci-fi",
      "Grain or noise level remains constant across scenes",
      "Overall grade keeps noir contrast without over-saturation"
    ],
    "sky-palatine": [
      "Palace architecture language stays consistent (arches, columns, motifs)",
      "Cloud layers and horizon line behave consistently in parallax",
      "Gold and marble materials keep same reflectivity and roughness",
      "Sky colour progression changes smoothly (dawn/day/dusk/night)",
      "Glass and crystal refract light in a predictable style",
      "Character robes, armour and adornments never drift",
      "Waterfalls and cloud flows keep same motion style",
      "No sudden jump in scale of platforms or palaces",
      "Lens flare and bloom effects remain controlled and cohesive",
      "Overall tone remains majestic and luminous, not grimy"
    ],
    "umbral-crusade": [
      "Crusader armour silhouettes and insignia stay exact",
      "Void creatures share a coherent visual language and material",
      "Holy light and void darkness use stable opposing palettes",
      "Candle, lantern and torchlight remain warm and consistent",
      "Church and cathedral architecture stay stylistically aligned",
      "Void rift textures and edges remain recognisable each time",
      "Blood, ash and dust behave with grounded physics",
      "Fog level and colour remain coherent across the sequence",
      "No sudden switch from painterly to hyper-real or vice versa",
      "Overall look balances solemn sacred tones with creeping shadow"
    ]
  },

  // ------------- SHARED CONTROLS -------------

  motionProfiles: [
    "measured-deliberate",
    "fast-aggressive",
    "explosive-burst",
    "heavy-slow",
    "floaty-mythic",
    "grounded-real"
  ],

  energies: ["low", "medium", "high", "extreme"],

  durations: ["5s", "8s", "10s", "12s"],

  lenses: [
    "35mm cinematic",
    "50mm portrait",
    "16mm wide dynamic",
    "24mm action",
    "telephoto compression"
  ]
};
