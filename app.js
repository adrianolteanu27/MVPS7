// app.js — MVPS Director (new machine, upgraded suggestions + auto-seed)
(function () {
  "use strict";

  // ------------- Data access -------------

  function getData() {
    if (typeof MVPS_DATA !== "undefined" && MVPS_DATA) {
      return MVPS_DATA;
    }

    // Fallback minimal data so the UI doesn't explode before data.js is ready
    return {
      universes: [
        { id: "arena-kinetics", label: "Arena Kinetics (1v1 Combat)" },
        { id: "mythic-brutality", label: "Mythic Brutality (Force / Resistance)" }
      ],
      presets: [
        {
          id: "ak-ranked-opener",
          universeId: "arena-kinetics",
          label: "Ranked Opener",
          description: "First round of a tense PvP match."
        },
        {
          id: "mb-siege-courtyard",
          universeId: "mythic-brutality",
          label: "Siege Courtyard",
          description: "Mythic breach into a ritual courtyard."
        }
      ],
      generators: [
        { id: "meta", label: "Meta (Text → Video)" },
        { id: "grok", label: "Grok" },
        { id: "veo3", label: "Veo 3" }
      ],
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
        ]
      },
      graphicsLocksByUniverse: {
        "arena-kinetics": [
          "Consistent fighter outfits and gloves",
          "Stable arena color grade",
          "Broadcast style lighting",
          "Sharp silhouettes, no motion smear",
          "Clean hit effects only",
          "Consistent crowd blur / detail",
          "Mat texture continuity",
          "Rope / barrier consistency",
          "No outfit drift between scenes",
          "No camera shake abuse"
        ],
        "mythic-brutality": [
          "Armor material + runes never drift",
          "Lighting logic locked (fire / moon)",
          "Stable color grade (warm vs cold)",
          "Consistent lens and DOF",
          "Controlled motion blur",
          "Texture density locked (no plastic)",
          "Environment architecture continuity",
          "Enemy silhouettes consistent",
          "Blood / debris discipline",
          "Hero silhouette always readable"
        ]
      },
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
  }

  const DATA = getData();

  // ------------- Helpers -------------

  function $(id) {
    return document.getElementById(id);
  }

  function textOrEmpty(value) {
    return (value || "").toString().trim();
  }

  function findUniverse(id) {
    return (DATA.universes || []).find((u) => u.id === id) || null;
  }

  function getUniversePresets(universeId) {
    return (DATA.presets || []).filter((p) => p.universeId === universeId);
  }

  function getUniverseVisualFamilies(universeId) {
    return (DATA.visualFamiliesByUniverse || {})[universeId] || [];
  }

  function getUniverseGraphicsLocks(universeId) {
    return (DATA.graphicsLocksByUniverse || {})[universeId] || [];
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // Insert text at caret in a textarea/input
  function insertAtCursor(el, text) {
    if (!el) return;
    const start = el.selectionStart || 0;
    const end = el.selectionEnd || 0;
    const value = el.value || "";
    el.value = value.slice(0, start) + text + value.slice(end);
    const pos = start + text.length;
    el.selectionStart = el.selectionEnd = pos;
    el.focus();
  }

  // ------------- State -------------

  const EMPTY_SCENE = () => ({
    objective: "",
    stakes: "",
    turn: "",
    payoff: "",
    story: "",
    suggestions: {
      A: [],
      B: [],
      C: []
    }
  });

  const episode = {
    universeId: DATA.universes?.[0]?.id || "",
    presetId: "",
    generatorId: DATA.generators?.[0]?.id || "meta",
    outputMode: "scene",
    visualFamily: "",
    graphicsLock: "",
    visualLockText: "",
    motionProfile: DATA.motionProfiles?.[0] || "",
    energy: DATA.energies?.[1] || "medium",
    duration: DATA.durations?.[2] || "10s",
    lens: DATA.lenses?.[0] || "",
    dna: {
      character: "",
      world: "",
      style: "",
      camera: ""
    },
    activeSceneIndex: 0,
    scenes: [EMPTY_SCENE(), EMPTY_SCENE(), EMPTY_SCENE(), EMPTY_SCENE(), EMPTY_SCENE()]
  };

  // ------------- Rendering -------------

  function renderUniverseSection() {
    const uniSel = $("universe-select");
    const presetSel = $("preset-select");
    const genSel = $("generator-select");
    const modeSel = $("output-mode-select");

    if (uniSel) {
      uniSel.innerHTML = "";
      (DATA.universes || []).forEach((u) => {
        const opt = document.createElement("option");
        opt.value = u.id;
        opt.textContent = u.label || u.id;
        uniSel.appendChild(opt);
      });
      uniSel.value = episode.universeId;
    }

    if (genSel) {
      genSel.innerHTML = "";
      (DATA.generators || []).forEach((g) => {
        const opt = document.createElement("option");
        opt.value = g.id;
        opt.textContent = g.label || g.id;
        genSel.appendChild(opt);
      });
      genSel.value = episode.generatorId;
    }

    if (modeSel) {
      modeSel.value = episode.outputMode;
    }

    if (presetSel) {
      const presets = getUniversePresets(episode.universeId);
      presetSel.innerHTML = "";
      presets.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.label || p.id;
        presetSel.appendChild(opt);
      });
      if (!episode.presetId && presets[0]) {
        episode.presetId = presets[0].id;
      }
      if (episode.presetId) {
        presetSel.value = episode.presetId;
      }
    }
  }

  function renderVisualSection() {
    const famSel = $("visual-family-select");
    const lockSel = $("graphics-lock-select");
    const visualLockText = $("visual-lock-text");
    const motionSel = $("motion-profile-select");
    const energySel = $("energy-select");
    const durationSel = $("duration-select");
    const lensSel = $("lens-select");

    const fams = getUniverseVisualFamilies(episode.universeId);
    const locks = getUniverseGraphicsLocks(episode.universeId);

    if (famSel) {
      famSel.innerHTML = "";
      fams.forEach((f) => {
        const opt = document.createElement("option");
        opt.value = f;
        opt.textContent = f;
        famSel.appendChild(opt);
      });
      if (!episode.visualFamily && fams[0]) {
        episode.visualFamily = fams[0];
      }
      if (episode.visualFamily) famSel.value = episode.visualFamily;
    }

    if (lockSel) {
      lockSel.innerHTML = "";
      locks.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l;
        opt.textContent = l;
        lockSel.appendChild(opt);
      });
      if (!episode.graphicsLock && locks[0]) {
        episode.graphicsLock = locks[0];
      }
      if (episode.graphicsLock) lockSel.value = episode.graphicsLock;
    }

    if (visualLockText) {
      visualLockText.value = episode.visualLockText;
    }

    if (motionSel) {
      motionSel.innerHTML = "";
      (DATA.motionProfiles || []).forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        motionSel.appendChild(opt);
      });
      if (!episode.motionProfile && DATA.motionProfiles?.[0]) {
        episode.motionProfile = DATA.motionProfiles[0];
      }
      motionSel.value = episode.motionProfile;
    }

    if (energySel) {
      energySel.innerHTML = "";
      (DATA.energies || []).forEach((e) => {
        const opt = document.createElement("option");
        opt.value = e;
        opt.textContent = e;
        energySel.appendChild(opt);
      });
      if (!episode.energy && DATA.energies?.[1]) {
        episode.energy = DATA.energies[1];
      }
      energySel.value = episode.energy;
    }

    if (durationSel) {
      durationSel.innerHTML = "";
      (DATA.durations || []).forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        durationSel.appendChild(opt);
      });
      if (!episode.duration && DATA.durations?.[2]) {
        episode.duration = DATA.durations[2];
      }
      durationSel.value = episode.duration;
    }

    if (lensSel) {
      lensSel.innerHTML = "";
      (DATA.lenses || []).forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l;
        opt.textContent = l;
        lensSel.appendChild(opt);
      });
      if (!episode.lens && DATA.lenses?.[0]) {
        episode.lens = DATA.lenses[0];
      }
      lensSel.value = episode.lens;
    }
  }

  function getBeatNameForScene(universeId, sceneIndex) {
    const idx = clamp(sceneIndex, 0, 4);

    switch (universeId) {
      case "arena-kinetics": {
        const beats = [
          "Round Start",
          "Footsies / First Hit",
          "Corner Pressure",
          "Clutch Exchange",
          "KO / Victory Pose"
        ];
        return beats[idx];
      }
      case "mythic-brutality": {
        const beats = [
          "Omen / Entry",
          "Engage",
          "Contest / Grind",
          "Turn",
          "Rupture / Aftermath"
        ];
        return beats[idx];
      }
      case "relic-pursuit": {
        const beats = [
          "Arrival / Approach",
          "First Contact with Ruin",
          "Trap / Test",
          "Collapse / Escape Start",
          "Run / Epilogue Hook"
        ];
        return beats[idx];
      }
      case "noir-vigil": {
        const beats = [
          "Watch / Patrol",
          "Suspicion",
          "Confrontation",
          "Interrogation / Reveal",
          "Cleanup / Watch Again"
        ];
        return beats[idx];
      }
      default: {
        const beats = ["Entry", "Build", "Clash", "Turn", "Resolution"];
        return beats[idx];
      }
    }
  }

  function renderSceneTabs() {
    const tabsContainer = $("scene-tabs");
    if (!tabsContainer) return;
    const tabs = tabsContainer.querySelectorAll(".scene-tab");
    tabs.forEach((btn) => {
      const idx = parseInt(btn.getAttribute("data-scene-index"), 10);
      if (idx === episode.activeSceneIndex) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  function renderSceneFields() {
    const idx = episode.activeSceneIndex;
    const scene = episode.scenes[idx];

    const beatPill = $("scene-beat-pill");
    const universePill = $("scene-universe-pill");
    const uni = findUniverse(episode.universeId);

    if (beatPill) {
      beatPill.textContent = "Beat: " + getBeatNameForScene(episode.universeId, idx);
    }
    if (universePill) {
      universePill.textContent = "Universe: " + (uni?.label || episode.universeId || "—");
    }

    const objIn = $("scene-objective-input");
    const stakesIn = $("scene-stakes-input");
    const turnIn = $("scene-turn-input");
    const payoffIn = $("scene-payoff-input");
    const storyText = $("scene-story-text");

    if (objIn) objIn.value = scene.objective || "";
    if (stakesIn) stakesIn.value = scene.stakes || "";
    if (turnIn) turnIn.value = scene.turn || "";
    if (payoffIn) payoffIn.value = scene.payoff || "";
    if (storyText) storyText.value = scene.story || "";

    const aBox = $("abc-a-text");
    const bBox = $("abc-b-text");
    const cBox = $("abc-c-text");

    const aLines = (scene.suggestions.A || []).map((t, i) => `${i + 1}) ${t}`);
    const bLines = (scene.suggestions.B || []).map((t, i) => `${i + 1}) ${t}`);
    const cLines = (scene.suggestions.C || []).map((t, i) => `${i + 1}) ${t}`);

    if (aBox) aBox.value = aLines.join("\n");
    if (bBox) bBox.value = bLines.join("\n");
    if (cBox) cBox.value = cLines.join("\n");
  }

  function renderDNASection() {
    const c = $("dna-character-input");
    const w = $("dna-world-input");
    const s = $("dna-style-input");
    const cam = $("dna-camera-input");

    if (c) c.value = episode.dna.character;
    if (w) w.value = episode.dna.world;
    if (s) s.value = episode.dna.style;
    if (cam) cam.value = episode.dna.camera;
  }

  function setStatus(text) {
    const pill = $("status-pill");
    if (pill) pill.textContent = "Status: " + text;
  }

  function renderAll() {
    renderUniverseSection();
    renderVisualSection();
    renderSceneTabs();
    renderSceneFields();
    renderDNASection();
  }

  // ------------- Scene updates -------------

  function updateCurrentSceneFromInputs() {
    const idx = episode.activeSceneIndex;
    const scene = episode.scenes[idx];

    const objIn = $("scene-objective-input");
    const stakesIn = $("scene-stakes-input");
    const turnIn = $("scene-turn-input");
    const payoffIn = $("scene-payoff-input");
    const storyText = $("scene-story-text");

    scene.objective = objIn ? objIn.value : scene.objective;
    scene.stakes = stakesIn ? stakesIn.value : scene.stakes;
    scene.turn = turnIn ? turnIn.value : scene.turn;
    scene.payoff = payoffIn ? payoffIn.value : scene.payoff;
    scene.story = storyText ? storyText.value : scene.story;
  }

  function clearScene(idx) {
    episode.scenes[idx] = EMPTY_SCENE();
    if (idx === episode.activeSceneIndex) {
      renderSceneFields();
    }
  }

  function clearEpisode() {
    for (let i = 0; i < 5; i++) {
      episode.scenes[i] = EMPTY_SCENE();
    }
    renderSceneFields();
  }

  // ------------- Seed story (auto suggestion for Scene 1) -------------

  function buildSeedStory(universeId, presetId, sceneIndex) {
    // Only need a solid default for Scene 1; later scenes are driven by ABC.
    const beat = getBeatNameForScene(universeId, sceneIndex);

    if (universeId === "arena-kinetics") {
      return (
        "The fighter steps into the ring under bright lights [slowly; 2s], " +
        "testing the canvas with a few light steps [probing; 1.4s]. " +
        "He raises his guard toward the rival across from him [steady; 1.2s], " +
        "while the crowd settles into a tense hush [hold; 1.0s]."
      );
    }

    if (universeId === "mythic-brutality") {
      return (
        "A heavy warrior pushes open the courtyard gate [slowly; 2.0s], " +
        "boots grinding over broken stone [grind; 1.4s]. " +
        "He studies the looming fortress walls and distant threat shapes [scan; 1.2s], " +
        "letting the storm-wind roll across his armour [hold; 1.0s]."
      );
    }

    if (universeId === "relic-pursuit") {
      // Tied to your treasure-hunter + island vibe
      return (
        "A treasure hunter rides a small ship over restless water [steadily; 2.0s], " +
        "watching a mysterious island rise out of the mist ahead [reveal; 1.6s]. " +
        "The boat scrapes against the silent shore [impact; 0.8s], " +
        "and he steps onto the empty beach, listening to the sudden quiet [hold; 1.2s]."
      );
    }

    if (universeId === "noir-vigil") {
      return (
        "A lone figure moves along a rain-slick alley [slowly; 2.0s], " +
        "coat catching neon reflections from flickering signs [reveal; 1.4s]. " +
        "He pauses beneath a fire escape to scan the street corners [scan; 1.2s], " +
        "letting the city noise fall into a low hum [hold; 1.0s]."
      );
    }

    // Generic fallback
    return (
      "The scene opens in the heart of this world [slowly; 2.0s], " +
      "showing the protagonist in their element [reveal; 1.4s]. " +
      "They take a small but clear action that hints at what is coming [gesture; 1.2s], " +
      "ending on a frame that invites the next beat (" +
      beat +
      ") [hold; 1.0s]."
    );
  }

  function autoSeedMainStoryIfEmpty() {
    const s0 = episode.scenes[0];
    if (!textOrEmpty(s0.story)) {
      s0.story = buildSeedStory(episode.universeId, episode.presetId, 0);
      if (episode.activeSceneIndex === 0) {
        renderSceneFields();
      }
    }
  }

  // ------------- ABC suggestions (5 variants per A/B/C) -------------

  function buildABCTemplate(universeId, baseStory, sceneIndex) {
    const trimmed = textOrEmpty(baseStory);
    const safeBase = trimmed || "The hero moves with intent [slowly; 1.4s].";
    const nextBeatName = getBeatNameForScene(universeId, sceneIndex + 1);

    // Small macro vocab per universe
    const M = {
      slow: "[slowly; 2.0s]",
      probe: "[probing; 1.6s]",
      burstShort: "[burst; 0.6s]",
      burstMed: "[burst; 0.8s]",
      holdShort: "[hold; 0.8s]",
      holdMed: "[hold; 1.0s]",
      angle: "[angle; 1.2s]",
      reveal: "[reveal; 1.4s]"
    };

    if (universeId === "arena-kinetics") {
      return {
        A: [
          "The pressure fighter steps in behind a tight guard " + M.probe + ", snapping a clean body shot that shifts momentum " + M.burstShort + ".",
          "He inches forward, tapping the lead leg with a checking kick " + M.probe + ", then stings the ribs with one sharp punch " + M.burstShort + ".",
          "The fighter backs the rival toward the logo " + M.probe + ", landing a single, clear strike to mark control " + M.burstShort + ".",
          "He threads a jab through the guard " + M.probe + ", then closes with a short hook that the cameras can read instantly " + M.burstShort + ".",
          "Footwork carries him just into range " + M.probe + ", where he plants one decisive shot before resetting " + M.burstShort + "."
        ],
        B: [
          "He circles along the edge of the ring " + M.angle + ", forcing the rival to turn and reset their stance " + M.holdShort + ".",
          "A quick feint high " + M.probe + " pulls the guard up, letting him slide sideways toward open space " + M.angle + ".",
          "The fighter rides the edge of kicking range " + M.probe + ", changing stance and angle to redraw the exchange " + M.angle + ".",
          "He steps off the centerline " + M.angle + ", letting a punch skim past before returning to an even stance " + M.holdShort + ".",
          "Side-steps bring him away from the ropes " + M.angle + ", keeping the geometry clean for the next trade " + M.holdShort + "."
        ],
        C: [
          "He reads a wild swing and counters with a tight combination " + M.burstMed + ", dropping the rival near the ropes where the crowd erupts " + M.holdMed + ".",
          "A timed slip under a hook " + M.probe + " turns into a snapping uppercut that sends the rival to the mat " + M.burstMed + ".",
          "He intercepts a kick with a crushing cross " + M.burstMed + ", leaving the opponent stumbling into the corner " + M.holdMed + ".",
          "A spin or jump finish is committed to fully " + M.burstMed + ", ending in a clear knockdown framed near the neutral corner " + M.holdMed + ".",
          "He strings together a short, brutal flurry " + M.burstMed + " that forces the referee to step in as the rival collapses " + M.holdMed + "."
        ]
      };
    }

    if (universeId === "mythic-brutality") {
      return {
        A: [
          "The warrior drives forward, letting each heavy step echo across stone " + M.slow + ", before delivering one brutal strike that shudders the wall " + M.burstMed + ".",
          "He leans his weight into the shield " + M.probe + ", smashing the threat back with a single decisive blow " + M.burstMed + ".",
          "The hero drags his weapon through the dust " + M.slow + ", then commits to one punishing swing that carves sparks from stone " + M.burstMed + ".",
          "He shoulders into the enemy line " + M.probe + ", cracking armour once and making the environment groan " + M.burstMed + ".",
          "A single, deliberate charge carries him into the fray " + M.slow + ", ending on one heavy impact against the nearest foe " + M.burstMed + "."
        ],
        B: [
          "He circles the threat along the broken courtyard edge " + M.angle + ", boots grinding over rubble as he searches for weakness " + M.reveal + ".",
          "A sidestep carries him around a fallen pillar " + M.angle + ", forcing the enemy to fight on uneven footing " + M.holdShort + ".",
          "He shifts to higher ground " + M.angle + ", letting lightning and fire expose shapes below " + M.reveal + ".",
          "A slow, deliberate reposition brings him in line with a cracked wall " + M.angle + ", ready to drive something through it " + M.holdShort + ".",
          "He drags a chain through the dust while circling " + M.angle + ", letting its rattle announce the next beat " + M.holdShort + "."
        ],
        C: [
          "A verdict-level blow lands " + M.burstMed + ", splitting stone and throwing debris outward as the scene locks on the aftermath " + M.holdMed + ".",
          "He slams the enemy into a wall or pillar " + M.burstMed + ", cracking it wide open and filling the air with dust " + M.holdMed + ".",
          "The ground itself fractures under his strike " + M.burstMed + ", opening a jagged faultline beneath the combatants " + M.holdMed + ".",
          "He hurls the foe across the courtyard " + M.burstMed + ", leaving them crushed against a chained gate " + M.holdMed + ".",
          "A final, two-handed blow collapses part of the arena " + M.burstMed + ", holding on the hero framed in falling ash " + M.holdMed + "."
        ]
      };
    }

    if (universeId === "relic-pursuit") {
      return {
        A: [
          "The treasure hunter advances toward the temple entrance " + M.slow + ", brushing vines aside as dust falls from carved stone " + M.reveal + ".",
          "He walks the length of a weathered dock " + M.slow + ", eyes on the looming ruin beyond the tree line " + M.reveal + ".",
          "Boots sink into wet sand " + M.slow + " as he follows the relic's trail toward the first set of steps " + M.reveal + ".",
          "He studies faded murals along the outer wall " + M.probe + ", tracing a single, crucial symbol with his fingers " + M.holdShort + ".",
          "The hunter tests each flagstone with careful weight " + M.probe + ", moving steadily closer to the sealed gate " + M.reveal + "."
        ],
        B: [
          "He chooses a narrow side path along crumbling ledges " + M.angle + ", trading speed for a safer line of approach " + M.holdMed + ".",
          "A short detour under hanging roots " + M.angle + " reveals a hidden window into the ruin " + M.reveal + ".",
          "He squeezes between two leaning pillars " + M.angle + ", avoiding a suspiciously clean main hallway " + M.holdShort + ".",
          "The hunter steps up onto a half-collapsed balcony " + M.angle + ", scouting traps below before committing " + M.reveal + ".",
          "He skirts the edge of a pit " + M.angle + ", checking the walls for hidden levers as he goes " + M.probe + "."
        ],
        C: [
          "As he crosses a key threshold " + M.probe + ", a pressure plate gives and darts erupt from the walls " + M.burstMed + ", forcing a desperate dive that ends on a narrow escape frame " + M.holdMed + ".",
          "A rope bridge snaps under his weight " + M.burstMed + ", leaving him clinging to a single plank over the drop " + M.holdMed + ".",
          "Sliding stone blocks close around him " + M.burstMed + ", shrinking his path to one final opening he must sprint toward " + M.holdMed + ".",
          "The relic chamber begins to collapse " + M.burstMed + ", showering dust as the exit becomes the only readable goal " + M.holdMed + ".",
          "A silent guardian statue comes to life " + M.burstMed + ", stepping off its pedestal and forcing a sudden change from exploration to survival " + M.holdMed + "."
        ]
      };
    }

    if (universeId === "noir-vigil") {
      return {
        A: [
          "The vigilante moves deeper into the alley " + M.slow + ", passing flickering signs and overflowing dumpsters " + M.reveal + ".",
          "He crosses the street beneath a buzzing streetlamp " + M.slow + ", keeping to the darkest edge of the sidewalk " + M.holdShort + ".",
          "Boots splash through shallow puddles " + M.slow + " as he heads toward a suspicious parked car " + M.reveal + ".",
          "He ducks under a fire escape " + M.probe + ", checking windows and doorways for motion " + M.holdShort + ".",
          "The vigilante walks the length of a rooftop " + M.slow + ", eyes locked on a single lit window across the block " + M.reveal + "."
        ],
        B: [
          "He shifts to a higher vantage point " + M.angle + ", climbing a fire ladder to watch the street from above " + M.holdMed + ".",
          "A slow circle around the corner " + M.angle + " reveals a hidden alley entrance " + M.reveal + ".",
          "He crosses to the opposite sidewalk " + M.angle + ", forcing suspects into the light of a shop front " + M.holdShort + ".",
          "The vigilante slips behind a pillar in a parking garage " + M.angle + ", lining up a clearer view of the meet " + M.reveal + ".",
          "He weaves through parked cars " + M.angle + ", listening for voices before he steps out " + M.holdShort + "."
        ],
        C: [
          "A suspect makes a sudden move " + M.probe + ", and the vigilante closes the gap with a fast, decisive takedown " + M.burstMed + ", pinning them in the light " + M.holdMed + ".",
          "He crashes through a side door " + M.burstMed + ", flipping the scene from surveillance to direct confrontation " + M.holdMed + ".",
          "A car engine roars to life " + M.burstMed + ", forcing him to leap onto the hood or side step away from impact " + M.holdMed + ".",
          "He drops from a rooftop ledge into the scene " + M.burstMed + ", landing in a classic vigilante pose " + M.holdMed + ".",
          "A single thrown gadget disables the lights " + M.burstMed + ", leaving only silhouettes in the neon glow " + M.holdMed + "."
        ]
      };
    }

    // Generic fallback — still 5 per type
    const genericA = [
      safeBase.replace(/\.$/, "") + " " + M.probe + ", taking a clear step toward the next beat (" + nextBeatName + ").",
      "The protagonist advances through the space " + M.slow + ", making one small but clear move that shifts the situation " + M.burstShort + ".",
      "They commit to a simple, readable action " + M.probe + " that sets up what must follow " + M.holdShort + ".",
      "A short push forward " + M.probe + " nudges the scene closer to the coming change (" + nextBeatName + ") " + M.holdShort + ".",
      "The hero moves with intent " + M.slow + ", taking one visible step that the camera can easily track " + M.burstShort + "."
    ];

    const genericB = [
      "They change angle inside the environment " + M.angle + ", revealing a new piece of information " + M.reveal + ".",
      "The protagonist circles around the obstacle " + M.angle + ", giving the audience a new perspective " + M.holdShort + ".",
      "A slow reposition " + M.angle + " opens up a different path toward the goal " + M.reveal + ".",
      "They step sideways out of their previous line " + M.angle + ", letting the world look slightly different " + M.holdShort + ".",
      "The camera follows as they move to higher or lower ground " + M.angle + ", reframing the stakes " + M.reveal + "."
    ];

    const genericC = [
      "A decisive action ruptures the current balance " + M.burstMed + ", ending on a strong, readable money frame " + M.holdMed + ".",
      "They trigger a clear consequence " + M.burstMed + ", letting dust, light or sound carry the moment " + M.holdMed + ".",
      "The scene snaps into a new state " + M.burstMed + ", leaving both character and world visibly changed " + M.holdMed + ".",
      "One bold choice lands " + M.burstMed + ", freezing the story on an image that begs continuation " + M.holdMed + ".",
      "The protagonist goes all-in on a move " + M.burstMed + ", and the camera holds on the aftermath " + M.holdMed + "."
    ];

    return { A: genericA, B: genericB, C: genericC };
  }

  function generateABCForScene(idx) {
    const scene = episode.scenes[idx];
    const tpl = buildABCTemplate(episode.universeId, scene.story, idx);
    scene.suggestions.A = tpl.A;
    scene.suggestions.B = tpl.B;
    scene.suggestions.C = tpl.C;
  }

  function applyABCToNext(idx, which) {
    const from = episode.scenes[idx];
    const toIndex = idx + 1;
    if (toIndex > 4) return;
    const to = episode.scenes[toIndex];
    const list = (from.suggestions || {})[which] || [];
    const suggestion = list[0] || "";
    if (!suggestion) return;
    if (!to.story) {
      to.story = suggestion;
    } else {
      to.story += (to.story.endsWith(".") ? " " : ". ") + suggestion;
    }
  }

  function autoBuildEpisodeSimple() {
    for (let i = 0; i < 4; i++) {
      generateABCForScene(i);
      applyABCToNext(i, "A");
    }
    renderSceneFields();
    setStatus("Episode auto-built (simple A-chain).");
  }

  // ------------- Builders -------------

  function summarizeDNA() {
    const dna = episode.dna;
    const parts = [];
    if (textOrEmpty(dna.character)) parts.push("Character: " + dna.character);
    if (textOrEmpty(dna.world)) parts.push("World: " + dna.world);
    if (textOrEmpty(dna.style)) parts.push("Style: " + dna.style);
    if (textOrEmpty(dna.camera)) parts.push("Camera: " + dna.camera);
    return parts.join(" | ");
  }

  function buildScenePrompt(idx) {
    const uni = findUniverse(episode.universeId);
    const scene = episode.scenes[idx];
    const beat = getBeatNameForScene(episode.universeId, idx);

    const preset = getUniversePresets(episode.universeId).find(
      (p) => p.id === episode.presetId
    );

    const header = [
      "Universe: " + (uni?.label || episode.universeId),
      "Preset: " + (preset?.label || episode.presetId || "—"),
      "Beat: Scene " + (idx + 1) + " — " + beat,
      "Generator: " + episode.generatorId
    ];

    const visuals = [
      "Visual family: " + (episode.visualFamily || "—"),
      "Graphics lock: " + (episode.graphicsLock || "—"),
      "Visual lock text: " + (episode.visualLockText || "—")
    ];

    const motion = [
      "Motion: " + (episode.motionProfile || "—"),
      "Energy: " + (episode.energy || "—"),
      "Duration: " + (episode.duration || "—"),
      "Lens: " + (episode.lens || "—")
    ];

    const dnaLine = summarizeDNA();

    const storyLines = [];
    if (textOrEmpty(scene.objective)) {
      storyLines.push("Objective: " + scene.objective);
    }
    if (textOrEmpty(scene.stakes)) {
      storyLines.push("Stakes: " + scene.stakes);
    }
    if (textOrEmpty(scene.turn)) {
      storyLines.push("Turn: " + scene.turn);
    }
    if (textOrEmpty(scene.payoff)) {
      storyLines.push("Payoff frame: " + scene.payoff);
    }

    const story = scene.story || "";

    const blocks = [];

    blocks.push(header.join(" | "));
    blocks.push(visuals.join(" | "));
    blocks.push(motion.join(" | "));
    if (dnaLine) blocks.push("Episode DNA: " + dnaLine);
    if (storyLines.length) blocks.push(storyLines.join(" | "));
    blocks.push("");
    blocks.push("Action (include inline timing macros):");
    blocks.push(story);

    return blocks.join("\n");
  }

  function buildEpisodeMulti() {
    const parts = [];
    for (let i = 0; i < 5; i++) {
      parts.push("=== Scene " + (i + 1) + " ===");
      parts.push(buildScenePrompt(i));
      if (i < 4) parts.push("");
    }
    return parts.join("\n");
  }

  function buildEpisodeSingle() {
    const uni = findUniverse(episode.universeId);
    const preset = getUniversePresets(episode.universeId).find(
      (p) => p.id === episode.presetId
    );

    const header = [
      "Universe: " + (uni?.label || episode.universeId),
      "Preset: " + (preset?.label || episode.presetId || "—"),
      "Generator: " + episode.generatorId
    ];

    const visuals = [
      "Visual family: " + (episode.visualFamily || "—"),
      "Graphics lock: " + (episode.graphicsLock || "—"),
      "Visual lock text: " + (episode.visualLockText || "—")
    ];

    const motion = [
      "Motion: " + (episode.motionProfile || "—"),
      "Energy: " + (episode.energy || "—"),
      "Duration: " + (episode.duration || "—"),
      "Lens: " + (episode.lens || "—")
    ];

    const dnaLine = summarizeDNA();

    const blocks = [];
    blocks.push(header.join(" | "));
    blocks.push(visuals.join(" | "));
    blocks.push(motion.join(" | "));
    if (dnaLine) blocks.push("Episode DNA: " + dnaLine);
    blocks.push("");

    for (let i = 0; i < 5; i++) {
      const scene = episode.scenes[i];
      const beat = getBeatNameForScene(episode.universeId, i);
      blocks.push("Scene " + (i + 1) + " — " + beat + ":");

      const storyParts = [];
      if (textOrEmpty(scene.objective)) {
        storyParts.push("Objective: " + scene.objective);
      }
      if (textOrEmpty(scene.stakes)) {
        storyParts.push("Stakes: " + scene.stakes);
      }
      if (textOrEmpty(scene.turn)) {
        storyParts.push("Turn: " + scene.turn);
      }
      if (textOrEmpty(scene.payoff)) {
        storyParts.push("Payoff frame: " + scene.payoff);
      }

      if (storyParts.length) blocks.push(storyParts.join(" | "));
      blocks.push(scene.story || "");
      blocks.push("");
    }

    return blocks.join("\n");
  }

  function buildMetaExtendScript() {
    const uni = findUniverse(episode.universeId);
    const preset = getUniversePresets(episode.universeId).find(
      (p) => p.id === episode.presetId
    );

    const visualLockLine =
      episode.visualLockText ||
      "consistent hero design and materials, consistent realism level, consistent color grade, consistent lighting logic, consistent lens feel, consistent motion blur and texture style across all scenes";

    const s1 = episode.scenes[0];
    const s2 = episode.scenes[1];
    const s3 = episode.scenes[2];
    const s4 = episode.scenes[3];
    const s5 = episode.scenes[4];

    const lines = [];

    lines.push("animate");
    lines.push(
      "UNIVERSE: " + (uni?.label || episode.universeId || "—")
    );
    lines.push("PRESET: " + (preset?.label || episode.presetId || "—"));
    lines.push("Visual Lock: " + visualLockLine);
    lines.push("");
    lines.push("GLOBAL CONTROL MACRO:");
    lines.push("- Stabilize/lock the opening seconds (no chaotic action).");
    lines.push("- One primary action beat per segment.");
    lines.push("- End each segment on a strong pose + visible consequence for clean extension.");
    lines.push("");

    // Base clip (Scene 1)
    lines.push("SCENE 1 (Base clip ~5s) — ENTRY / LOCK");
    lines.push("0.0–2.0s (LOCK): Establish hero and environment. No major contact. Use clear framing.");
    lines.push("2.0–4.2s (ACTION): Begin the main intention of this scene with one readable action.");
    lines.push("4.2–5.0s (POSE): Hold on a strong pose that invites extension.");
    lines.push("");
    lines.push("Action description (Scene 1):");
    lines.push(s1.story || "");
    lines.push("");

    // Extensions use Scenes 2–5 as narrative guidance
    function extBlock(label, desc, story) {
      lines.push(label);
      lines.push("0.0–0.6s (CARRY): Continue cleanly from the last pose; keep camera momentum readable.");
      lines.push("0.6–3.2s (ACTION): One clear beat that matches the scene's intention.");
      lines.push("3.2–4.0s (POSE): End on a money frame, with consequence visible.");
      lines.push("");
      lines.push("Action description (" + desc + "):");
      lines.push(story || "");
      lines.push("");
    }

    extBlock("EXTENSION 1 (4s) — DEVELOPMENT", "Scene 2", s2.story);
    extBlock("EXTENSION 2 (4s) — ESCALATION", "Scene 3", s3.story);
    extBlock("EXTENSION 3 (4s) — TURN", "Scene 4", s4.story);
    extBlock("EXTENSION 4 (4s) — RUPTURE / AFTERMATH", "Scene 5", s5.story);

    return lines.join("\n");
  }

  // ------------- Event wiring -------------

  function wireUniverseAndVisuals() {
    const uniSel = $("universe-select");
    const presetSel = $("preset-select");
    const genSel = $("generator-select");
    const modeSel = $("output-mode-select");
    const famSel = $("visual-family-select");
    const lockSel = $("graphics-lock-select");
    const visualLockText = $("visual-lock-text");
    const motionSel = $("motion-profile-select");
    const energySel = $("energy-select");
    const durationSel = $("duration-select");
    const lensSel = $("lens-select");

    if (uniSel) {
      uniSel.addEventListener("change", () => {
        episode.universeId = uniSel.value;
        const presets = getUniversePresets(episode.universeId);
        episode.presetId = presets[0]?.id || "";
        // reset visual identity to universe defaults
        episode.visualFamily = "";
        episode.graphicsLock = "";
        renderUniverseSection();
        renderVisualSection();
        autoSeedMainStoryIfEmpty();
        renderSceneFields();
        setStatus("Universe switched");
      });
    }

    if (presetSel) {
      presetSel.addEventListener("change", () => {
        episode.presetId = presetSel.value;
        autoSeedMainStoryIfEmpty();
        setStatus("Preset changed");
      });
    }

    if (genSel) {
      genSel.addEventListener("change", () => {
        episode.generatorId = genSel.value;
        setStatus("Generator set to " + episode.generatorId);
      });
    }

    if (modeSel) {
      modeSel.addEventListener("change", () => {
        episode.outputMode = modeSel.value;
        setStatus("Output mode: " + episode.outputMode);
      });
    }

    if (famSel) {
      famSel.addEventListener("change", () => {
        episode.visualFamily = famSel.value;
      });
    }

    if (lockSel) {
      lockSel.addEventListener("change", () => {
        episode.graphicsLock = lockSel.value;
      });
    }

    if (visualLockText) {
      visualLockText.addEventListener("input", () => {
        episode.visualLockText = visualLockText.value;
      });
    }

    if (motionSel) {
      motionSel.addEventListener("change", () => {
        episode.motionProfile = motionSel.value;
      });
    }

    if (energySel) {
      energySel.addEventListener("change", () => {
        episode.energy = energySel.value;
      });
    }

    if (durationSel) {
      durationSel.addEventListener("change", () => {
        episode.duration = durationSel.value;
      });
    }

    if (lensSel) {
      lensSel.addEventListener("change", () => {
        episode.lens = lensSel.value;
      });
    }
  }

  function wireSceneControls() {
    const tabsContainer = $("scene-tabs");
    if (tabsContainer) {
      tabsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".scene-tab");
        if (!btn) return;
        updateCurrentSceneFromInputs();
        const idx = parseInt(btn.getAttribute("data-scene-index"), 10);
        episode.activeSceneIndex = clamp(idx, 0, 4);
        renderSceneTabs();
        renderSceneFields();
        setStatus("Scene " + (episode.activeSceneIndex + 1) + " active");
      });
    }

    const objIn = $("scene-objective-input");
    const stakesIn = $("scene-stakes-input");
    const turnIn = $("scene-turn-input");
    const payoffIn = $("scene-payoff-input");
    const storyText = $("scene-story-text");

    [objIn, stakesIn, turnIn, payoffIn, storyText].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        updateCurrentSceneFromInputs();
      });
    });

    const macroButtons = document.querySelectorAll(".macro-chip");
    macroButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const macro = btn.getAttribute("data-macro") || "";
        insertAtCursor($("scene-story-text"), macro);
        updateCurrentSceneFromInputs();
      });
    });

    const btnGenABC = $("btn-generate-abc");
    if (btnGenABC) {
      btnGenABC.addEventListener("click", () => {
        generateABCForScene(episode.activeSceneIndex);
        renderSceneFields();
        setStatus("Generated A/B/C for Scene " + (episode.activeSceneIndex + 1));
      });
    }

    const btnApplyA = $("btn-apply-abc-a");
    const btnApplyB = $("btn-apply-abc-b");
    const btnApplyC = $("btn-apply-abc-c");

    if (btnApplyA) {
      btnApplyA.addEventListener("click", () => {
        applyABCToNext(episode.activeSceneIndex, "A");
        renderSceneFields();
        setStatus("Applied A to next scene");
      });
    }
    if (btnApplyB) {
      btnApplyB.addEventListener("click", () => {
        applyABCToNext(episode.activeSceneIndex, "B");
        renderSceneFields();
        setStatus("Applied B to next scene");
      });
    }
    if (btnApplyC) {
      btnApplyC.addEventListener("click", () => {
        applyABCToNext(episode.activeSceneIndex, "C");
        renderSceneFields();
        setStatus("Applied C to next scene");
      });
    }

    const btnAuto = $("btn-auto-build-episode");
    if (btnAuto) {
      btnAuto.addEventListener("click", () => {
        updateCurrentSceneFromInputs();
        autoBuildEpisodeSimple();
      });
    }

    const btnClearScene = $("btn-clear-scene");
    if (btnClearScene) {
      btnClearScene.addEventListener("click", () => {
        clearScene(episode.activeSceneIndex);
        setStatus("Scene cleared");
      });
    }

    const btnClearEpisode = $("btn-clear-episode");
    if (btnClearEpisode) {
      btnClearEpisode.addEventListener("click", () => {
        clearEpisode();
        setStatus("Episode cleared");
      });
    }
  }

  function wireDNA() {
    const c = $("dna-character-input");
    const w = $("dna-world-input");
    const s = $("dna-style-input");
    const cam = $("dna-camera-input");

    if (c) c.addEventListener("input", () => (episode.dna.character = c.value));
    if (w) w.addEventListener("input", () => (episode.dna.world = w.value));
    if (s) s.addEventListener("input", () => (episode.dna.style = s.value));
    if (cam) cam.addEventListener("input", () => (episode.dna.camera = cam.value));
  }

  function wireOutput() {
    const outBox = $("output-textarea");
    const btnScene = $("btn-build-scene");
    const btnEpMulti = $("btn-build-episode-multi");
    const btnEpSingle = $("btn-build-episode-single");
    const btnMeta = $("btn-build-meta-extend");
    const btnAnalysis = $("btn-analysis");

    function setOutput(text) {
      if (outBox) outBox.value = text;
    }

    if (btnScene) {
      btnScene.addEventListener("click", () => {
        updateCurrentSceneFromInputs();
        const txt = buildScenePrompt(episode.activeSceneIndex);
        setOutput(txt);
        setStatus("Scene prompt built");
      });
    }

    if (btnEpMulti) {
      btnEpMulti.addEventListener("click", () => {
        updateCurrentSceneFromInputs();
        const txt = buildEpisodeMulti();
        setOutput(txt);
        setStatus("Episode (5 prompts) built");
      });
    }

    if (btnEpSingle) {
      btnEpSingle.addEventListener("click", () => {
        updateCurrentSceneFromInputs();
        const txt = buildEpisodeSingle();
        setOutput(txt);
        setStatus("Episode (single prompt) built");
      });
    }

    if (btnMeta) {
      btnMeta.addEventListener("click", () => {
        updateCurrentSceneFromInputs();
        const txt = buildMetaExtendScript();
        setOutput(txt);
        setStatus("Meta Extend script built");
      });
    }

    if (btnAnalysis) {
      btnAnalysis.addEventListener("click", () => {
        // Placeholder: later, this can call an analysis function
        setStatus("Analysis requested (hook not implemented yet)");
      });
    }
  }

  function wireToggles() {
    const iconToggle = $("toggle-icon-mode");
    const compactToggle = $("toggle-compact");

    if (iconToggle) {
      iconToggle.addEventListener("change", () => {
        document.body.classList.toggle("mvps-icon-mode", iconToggle.checked);
      });
    }

    if (compactToggle) {
      compactToggle.addEventListener("change", () => {
        document.body.classList.toggle("mvps-compact", compactToggle.checked);
      });
    }
  }

  // ------------- Init -------------

  function init() {
    renderAll();
    autoSeedMainStoryIfEmpty();
    renderSceneFields();
    wireUniverseAndVisuals();
    wireSceneControls();
    wireDNA();
    wireOutput();
    wireToggles();
    setStatus("Ready");
    // Expose for debugging if needed
    window.MVPS = { episode, DATA };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
