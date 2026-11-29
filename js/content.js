/**
 * LOGMAT — Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Centralized data store for Matías Agustín Delega (LOGMAT).
 *
 * All editable texts, verified games, streaming embeds, and contacts are
 * defined here.
 */

window.PORTFOLIO_CONTENT = {
  meta: {
    brand: "LOGMAT",
    author: "Matías Agustín Delega",
    role: "Independent Game Developer & Music Producer",
    location: "Buenos Aires, Argentina",
    canonicalUrl: "https://logmat-code.github.io/logmat-portfolio/"
  },

  hero: {
    title: "LOGMAT",
    subtitle: "Independent Game Developer & Music Producer",
    description:
      "I'm Matías Agustín Delega, an independent game developer and music producer based in Buenos Aires, Argentina. Here you'll find my games, music, and the work behind them.",
    actions: {
      primary: {
        label: "Explore Games",
        href: "#games"
      },
      secondary: {
        label: "Explore Music",
        href: "#music"
      }
    },
    featuredGameId: "dont-follow-my-voice"
  },

  games: {
    sectionLabel: "01 // INTERACTIVE WORKS",
    heading: "Games",
    intro: "Explore my independent game projects and development work.",

    /**
     * Published & Jam Games (Google Play & itch.io)
     */
    published: [
      {
        id: "cursed-harvest",
        category: "released",
        code: "JAM-01",
        title: "Cursed Harvest",
        badge: "#40 · Synty Spooky Jam 2026",
        badgeUrl: "https://itch.io/jam/synty-spooky-jam-oct26/results",
        badgeActionLabel: "View Jam Results",
        summary:
          "A folk-horror survivor roguelike with escalating enemy waves, cursed rituals, and persistent upgrades.",
        extendedDescription:
          "Fight through escalating waves of enemies, collect Cursed Seeds, survive dangerous Harvest rituals, and build your character both during each run and permanently through the Harvest Essence upgrade system across five distinct realms.",
        status: "Released",
        platform: "Android · Browser",
        jam: "Synty Spooky Jam — October 2026",
        jamResult: "#40 (Community Choice)",
        engine: "Unity",
        thirdPartyAssetsNotice:
          "Built in Unity using stylized 3D environment and character assets from Synty Studios.",
        controls: [
          { key: "WASD / Virtual Touch", action: "Move character" },
          { key: "ESC / Pause", action: "Pause game" },
          { key: "Mouse / Tap", action: "Menus & UI interaction" },
          { key: "ENTER / Button", action: "Confirm / Continue" }
        ],
        media: {
          coverImage: "assets/games/cursed-harvest-cover.png",
          coverAlt: "Cursed Harvest folk-horror survivor roguelike cover artwork",
          screenshots: [
            {
              src: "assets/games/cursed-harvest-screen-1.png",
              alt: "Cursed Harvest gameplay showing survivor combat and enemy wave",
              caption: "Arena combat with escalating enemy waves"
            },
            {
              src: "assets/games/cursed-harvest-screen-2.png",
              alt: "Cursed Harvest boss encounter and ritual mechanics",
              caption: "Boss encounter & harvest ritual"
            },
            {
              src: "assets/games/cursed-harvest-screen-3.png",
              alt: "Cursed Harvest upgrade progression interface",
              caption: "Harvest Essence meta-progression"
            }
          ]
        },
        play: {
          googlePlayUrl: "https://play.google.com/store/apps/details?id=com.logmat.cursedharvest",
          itchPageUrl: "https://logmat.itch.io/cursed-harvest",
          embedBuildUrl: ""
        }
      },
      {
        id: "my-shadow-quit",
        category: "jam",
        code: "JAM-02",
        title: "My Shadow Quit: The Last Flame",
        badge: "#73 in Theme · #201 Overall",
        badgeUrl: "https://itch.io/jam/ai-jam-5/rate/5237563",
        badgeActionLabel: "View Jam Results",
        jamResultsTable: [
          { criterion: "Theme", rank: "#73", score: "3.878", rawScore: "4.750" },
          { criterion: "Fun", rank: "#163", score: "2.858", rawScore: "3.500" },
          { criterion: "AI Usage", rank: "#165", score: "3.266", rawScore: "4.000" },
          { criterion: "Graphics", rank: "#177", score: "2.858", rawScore: "3.500" },
          { criterion: "Overall", rank: "#201", score: "2.449", rawScore: "3.000" }
        ],
        summary:
          "A dark fantasy puzzle-platformer where a wanderer and their living shadow work together through light and darkness.",
        extendedDescription:
          "Armed with a mysterious torch, navigate ancient ruins, manipulate light and darkness, overcome deadly obstacles, and uncover the secrets behind the world's last remaining flame across 50 levels in 5 worlds. Switch between wanderer and shadow, master their unique abilities, and discover that sometimes darkness is the only way forward.",
        status: "Public / Jam Release",
        platform: "Browser / WebGL",
        jam: "AI Browser Game Jam 5",
        jamResult: "#73 in Theme · #201 Overall",
        engine: "Unity",
        thirdPartyAssetsNotice:
          "Developed for AI Browser Game Jam 5 (Theme: TORCH) with AI-assisted tools and Unity.",
        controls: [
          { key: "A / D or Arrow Keys", action: "Move" },
          { key: "Space", action: "Jump" },
          { key: "Tab", action: "Switch Character (Wanderer / Shadow)" },
          { key: "Q", action: "Pick Up / Place Torch" },
          { key: "E", action: "Interact" },
          { key: "J", action: "Attack" },
          { key: "F", action: "Switch Weapon" },
          { key: "Esc", action: "Pause" }
        ],
        media: {
          coverImage: "assets/games/my-shadow-quit-cover.png",
          coverAlt: "My Shadow Quit: The Last Flame dark fantasy puzzle-platformer cover artwork",
          screenshots: [
            {
              src: "assets/games/my-shadow-quit-screen-1.png",
              alt: "My Shadow Quit puzzle platforming showing light and shadow duality",
              caption: "Manipulating torch light to navigate ruins"
            },
            {
              src: "assets/games/my-shadow-quit-screen-2.png",
              alt: "My Shadow Quit character switching and cooperative puzzle solving",
              caption: "Cooperative mechanics between wanderer and shadow"
            },
            {
              src: "assets/games/my-shadow-quit-screen-3.png",
              alt: "My Shadow Quit dark fantasy atmosphere and level progression",
              caption: "Environmental challenges and puzzle mechanics"
            }
          ]
        },
        play: {
          itchPageUrl: "https://logmat.itch.io/my-shadow-quit",
          embedBuildUrl: ""
        }
      },
      {
        id: "1-percent-battery",
        category: "released",
        code: "MOB-01",
        title: "1% Battery",
        badge: "Google Play Release",
        badgeUrl: "https://play.google.com/store/apps/details?id=com.logmat.onepercentbattery",
        badgeActionLabel: "View on Google Play",
        summary:
          "A mobile arcade runner built around quick sessions, readable obstacles, and responsive character feedback. Designed as a short, playable break from endless scrolling.",
        extendedDescription:
          "1% BATTERY. challenges players to navigate dynamic courses and manage crucial energy levels. Features continuous runner action across three distinct game modes, collectible energy power-ups, daily obstacle challenges, and unlockable character skins.",
        status: "Published / Mobile Release",
        platform: "Android (Google Play)",
        engine: "Unity",
        controls: [
          { key: "Touch / Swipe", action: "Navigate courses & avoid obstacles" },
          { key: "Tap", action: "Jump & collect energy batteries" },
          { key: "UI Touch", action: "Equip skins & select game modes" }
        ],
        media: {
          coverImage: "assets/games/1-percent-battery-cover.png",
          coverAlt: "1% Battery mobile arcade runner cover on Google Play",
          screenshots: [
            {
              src: "assets/games/1-percent-battery-screen-1.png",
              alt: "1% Battery course obstacle navigation gameplay",
              caption: "Dynamic obstacle courses and energy management"
            },
            {
              src: "assets/games/1-percent-battery-screen-2.png",
              alt: "1% Battery fast-paced reflex runner gameplay",
              caption: "Quick, focused endless runner sessions"
            }
          ]
        },
        play: {
          googlePlayUrl: "https://play.google.com/store/apps/details?id=com.logmat.onepercentbattery"
        }
      },
      {
        id: "gravity-switch",
        category: "released",
        code: "MOB-02",
        title: "Gravity Switch",
        badge: "Google Play Release",
        badgeUrl: "https://play.google.com/store/apps/details?id=com.logmat.gravityswitch",
        badgeActionLabel: "View on Google Play",
        summary:
          "A mobile arcade game built around a simple interaction: switching gravity. A focused control scheme turns movement and timing into the core challenge.",
        extendedDescription:
          "Defy gravity. Dodge obstacles. Beat your best. An arcade runner where inverting gravity between the floor and ceiling is the key to survival: time your moves, chase personal best distances, and collect coins in quick, focused play sessions.",
        status: "Published / Mobile Release",
        platform: "Android (Google Play)",
        engine: "Unity",
        controls: [
          { key: "Tap Screen", action: "Switch gravity between floor and ceiling" },
          { key: "Timing", action: "Dodge obstacles and navigate hazard corridors" }
        ],
        media: {
          coverImage: "assets/games/gravity-switch-cover.png",
          coverAlt: "Gravity Switch mobile arcade runner cover on Google Play",
          screenshots: [
            {
              src: "assets/games/gravity-switch-screen-1.png",
              alt: "Gravity Switch floor and ceiling inversion gameplay",
              caption: "Alternate between floor and ceiling to survive"
            },
            {
              src: "assets/games/gravity-switch-screen-2.png",
              alt: "Gravity Switch minimalist hazard avoidance",
              caption: "Precision timing and distance record challenges"
            }
          ]
        },
        play: {
          googlePlayUrl: "https://play.google.com/store/apps/details?id=com.logmat.gravityswitch"
        }
      },
      {
        id: "neon-drift",
        category: "released",
        code: "MOB-03",
        title: "NEON DRIFT.",
        badge: "Google Play Release",
        badgeUrl: "https://play.google.com/store/apps/details?id=com.logmat.neondrift",
        badgeActionLabel: "View on Google Play",
        summary:
          "An arcade driving game built around drifting, weaving through traffic, building Flow multipliers, and chasing high-score records.",
        extendedDescription:
          "Chain drifts to build your Flow multiplier and charge your boost while dodging traffic and pulling off near misses. Earn Neon Credits to unlock cars, upgrade engine, turbo, steering, drift control, brakes, and durability, and customize paint, liveries, rims, underglow, and tire smoke.",
        status: "Released",
        platform: "Android (Google Play)",
        media: {
          coverImage: "assets/games/neon-drift-cover.png",
          coverAlt: "NEON DRIFT. arcade driving game cover on Google Play",
          screenshots: [
            {
              src: "assets/games/neon-drift-screen-1.png",
              alt: "NEON DRIFT. arcade drifting and traffic dodging gameplay",
              caption: "Chain drifts and weave through traffic"
            },
            {
              src: "assets/games/neon-drift-screen-2.png",
              alt: "NEON DRIFT. Flow multiplier and boost gameplay",
              caption: "Build Flow multipliers and charge boost"
            },
            {
              src: "assets/games/neon-drift-screen-3.png",
              alt: "NEON DRIFT. garage upgrades and car customization",
              caption: "Unlock cars, upgrades, and visual customization"
            }
          ]
        },
        play: {
          googlePlayUrl: "https://play.google.com/store/apps/details?id=com.logmat.neondrift"
        }
      },
      {
        id: "recoil-express",
        category: "jam",
        code: "JAM-03",
        title: "RECOIL EXPRESS: LUCKY CHAMBER",
        badge: "#207 in Fun Factor · #572 Overall",
        badgeUrl: "https://itch.io/jam/official-unity-game-jam-2026/rate/5354655",
        badgeActionLabel: "View Jam Results",
        jamResultsTable: [
          { criterion: "Fun Factor", rank: "#207", score: "3.175", rawScore: "3.667" },
          { criterion: "Sound Design", rank: "#511", score: "2.454", rawScore: "2.833" },
          { criterion: "Uniqueness/Creativity", rank: "#541", score: "2.598", rawScore: "3.000" },
          { criterion: "Overall", rank: "#572", score: "2.338", rawScore: "2.700" },
          { criterion: "Visual Design", rank: "#720", score: "2.021", rawScore: "2.333" },
          { criterion: "Narrative Design", rank: "#741", score: "1.443", rawScore: "1.667" }
        ],
        summary:
          "A top-down action roguelite where gun recoil is your only way to move. Aim opposite your destination, fire to launch yourself across the room, and make every seventh shot count.",
        extendedDescription:
          "The pistol, shotgun, and SMG share one shot counter: every seventh shot pierces enemies, deals 50% more damage, and gives 60% more recoil. Fight through 12 industrial chambers, spend Scrap on repairs and upgrades, and face RECOIL PROTOTYPE 07, a three-phase boss. Made for the Official 2026 Unity Game Jam (theme: Lucky Number).",
        status: "Released",
        platform: "Browser / WebGL",
        jam: "Official 2026 Unity Game Jam",
        jamResult: "#207 in Fun Factor · #572 Overall",
        engine: "Unity",
        controls: [
          { key: "Mouse", action: "Aim" },
          { key: "Left click", action: "Fire and propel yourself backward" },
          { key: "1 / 2 / 3 or Wheel", action: "Switch weapons" },
          { key: "R", action: "Reload" },
          { key: "E", action: "Interact with terminals, shops, and exit doors" },
          { key: "Esc", action: "Pause" }
        ],
        media: {
          coverImage: "assets/games/recoil-express-cover.png",
          coverAlt: "RECOIL EXPRESS: LUCKY CHAMBER official cover artwork",
          screenshots: [
            { src: "assets/games/recoil-express-screen-1.png", alt: "RECOIL EXPRESS gameplay screenshot", caption: "Recoil-powered movement through industrial chambers" },
            { src: "assets/games/recoil-express-screen-2.png", alt: "RECOIL EXPRESS combat screenshot", caption: "Shared shot counter across weapons" },
            { src: "assets/games/recoil-express-screen-3.png", alt: "RECOIL EXPRESS boss and chamber screenshot", caption: "Chamber routes and boss encounter" }
          ]
        },
        play: {
          itchPageUrl: "https://logmat.itch.io/recoil-express",
          embedBuildUrl: ""
        }
      },
      {
        id: "last-light",
        category: "jam",
        code: "JAM-04",
        title: "Last Light",
        badge: "2026 Epic AI MegaJam",
        badgeUrl: "https://itch.io/jam/2026-epic-ai-megajam",
        badgeActionLabel: "View Jam Page",
        summary:
          "A first-person horror game set in an underground power station. Share a limited battery between your flashlight, which repels a stalking creature, and three terminals needed to unlock the escape elevator.",
        extendedDescription:
          "Designed for a 5–8 minute session, with exploration, energy management, and a final return to the elevator. Made for the 2026 Epic AI MegaJam.",
        status: "Released",
        platform: "macOS (Apple Silicon download)",
        jam: "2026 Epic AI MegaJam",
        jamResult: "Official Jam Entry",
        engine: "Unreal Engine",
        controls: [
          { key: "WASD / Mouse", action: "Move and look" },
          { key: "Right mouse / F", action: "Toggle flashlight" },
          { key: "E", action: "Interact and confirm" },
          { key: "Esc / P", action: "Pause" }
        ],
        media: {
          coverImage: "assets/games/last-light-cover.png",
          coverAlt: "Last Light official cover artwork",
          screenshots: []
        },
        play: {
          itchPageUrl: "https://logmat.itch.io/last-light",
          itchLabel: "View on itch.io",
          embedBuildUrl: ""
        }
      },
      {
        id: "dont-follow-my-voice",
        category: "jam",
        code: "REL-01",
        title: "Don’t Follow My Voice",
        badge: "Released · Desktop",
        summary:
          "A first-person psychological horror and investigation game about conflicting instructions and physical evidence inside a sealed industrial facility.",
        extendedDescription:
          "Compare spoken instructions from Mara and the facility’s AI, ECHO, with physical evidence in your surroundings. Solve connected electrical, pressure, and relay puzzles, investigate records, and reach one of two endings. In-development expanded campaign with macOS Universal, Windows x64, and Linux x64 downloads.",
        status: "Released",
        platform: "macOS · Windows · Linux",
        engine: "Unity",
        controls: [
          { key: "WASD", action: "Move" },
          { key: "Mouse", action: "Look" },
          { key: "E", action: "Interact" },
          { key: "F", action: "Flashlight" },
          { key: "Tab", action: "Records and transcript" },
          { key: "Esc", action: "Pause" }
        ],
        media: {
          coverImage: "assets/games/dont-follow-my-voice-cover.png",
          coverAlt: "Don’t Follow My Voice official cover artwork",
          screenshots: []
        },
        play: {
          itchPageUrl: "https://logmat.itch.io/dont-follow-my-voice",
          itchLabel: "View on itch.io",
          embedBuildUrl: ""
        }
      }
    ],

    /**
     * Projects in Development (Provisional and active prototypes)
     * Descriptions reflect verified concepts from documentation and CV.
     */
    inDevelopment: [
      {
        id: "the-floor-is-dying",
        code: "DEV-01",
        title: "The Floor Is Dying",
        status: "In Development",
        summary:
          "An independent Unity game project combining original audio production and visual asset development.",
        engine: "Unity"
      },
      {
        id: "the-last-train",
        code: "DEV-02",
        title: "The Last Train",
        status: "In Development",
        summary:
          "A mobile strategy game concept combining tower defense, deckbuilding, and roguelite progression around a moving train. Designed for portrait play, with resource management shaping each run.",
        engine: "Unity"
      },
      {
        id: "necromancers-deck",
        code: "DEV-03",
        title: "Necromancers Deck",
        status: "In Development",
        summary:
          "A card-based strategy project built around summons, creatures, and tactical combat. Development explores card interactions, enemy behavior, combat feedback, and progression.",
        engine: "Unity"
      },
      {
        id: "memory-ghost",
        code: "DEV-04",
        title: "MEMORY//GHOST",
        status: "In Development",
        engine: "Unity",
        targetPlatform: "macOS Apple Silicon",
        summary:
          "A 2D pixel-art narrative investigation game built around interconnected cases, evidence gathering, and deduction.",
        tags: ["Narrative Investigation", "Deduction", "Pixel Art"]
      },
      {
        id: "flesh-circuit",
        code: "DEV-05",
        title: "Flesh Circuit",
        status: "In Development",
        engine: "Unity",
        targetPlatform: "PC",
        summary:
          "A biomechanical 2D metroidvania featuring interconnected exploration, ability-based traversal, and backtracking through evolving routes.",
        tags: ["Metroidvania", "Biomechanical", "Exploration"]
      },
      {
        id: "null-sector",
        code: "DEV-06",
        title: "Null Sector",
        status: "In Development",
        engine: "Unreal Engine 5",
        targetPlatform: "Windows PC",
        summary:
          "A cyberpunk tactical FPS project combining customizable weapons, tactical movement, and hacking systems in a megacity controlled by military AI.",
        tags: ["Tactical FPS", "Cyberpunk", "Hacking"]
      },
      {
        id: "shopping-therapy",
        code: "DEV-07",
        title: "Shopping Therapy",
        status: "In Development",
        engine: "Unity",
        targetPlatform: "Android",
        summary:
          "A cartoon-styled 2D mobile action game set across a shopping mall. Fight and dodge enemies, complete objectives, and upgrade equipment and cosmetics as you progress through its stores and floors.",
        tags: ["Mobile Action", "2D", "Equipment Progression"]
      },
      {
        id: "maag-the-game",
        code: "DEV-08",
        title: "MAAG: The Game",
        status: "In Development",
        engine: "Unity",
        targetPlatform: "Android",
        summary:
          "A music-driven action game combining a narrative hub, a two-deck DJ console, and top-down survival combat. Mix tracks, build a sonic loadout, and confront a system shaped by the music industry.",
        tags: ["Music", "Survival Action", "DJ Mixing"]
      },
      {
        id: "final-station",
        code: "DEV-09",
        title: "Final Station",
        status: "In Development",
        engine: "Unity",
        summary: "A narrative adventure project developed in Unity."
      },
      {
        id: "abyss-drift",
        code: "DEV-11",
        title: "ABYSS DRIFT",
        status: "In Development",
        engine: "Unity 6 (URP)",
        targetPlatform: "Android (Landscape)",
        summary:
          "An underwater survival exploration game for Android. Navigate submerged caves and abandoned facilities, manage oxygen and depth pressure, gather resources, and craft equipment to reach deeper areas while avoiding hostile creatures.",
        extendedDescription:
          "Explore underwater cave networks and a submerged station, search for air pockets and resources, and improve your equipment to withstand greater depths. Environmental hazards and hostile creatures add pressure to each expedition.",
        tags: ["Underwater Survival", "Exploration", "Crafting"]
      },
      {
        id: "dont-follow-my-voice-vr",
        category: "vr",
        code: "DEV-11",
        title: "Don’t Follow My Voice: VR Edition",
        status: "In Development",
        engine: "Unity",
        targetPlatform: "Meta Quest",
        summary:
          "A standalone VR adaptation of Don’t Follow My Voice, bringing its psychological horror, exploration, and unreliable instructions into an immersive first-person experience.",
        tags: ["VR", "Psychological Horror", "Narrative"]
      },
      {
        id: "last-light-vr",
        category: "vr",
        code: "DEV-12",
        title: "Last Light VR",
        status: "In Development",
        engine: "Unreal Engine 5",
        targetPlatform: "Meta Quest 3S",
        summary:
          "A standalone VR adaptation of Last Light, centered on flashlight interaction, limited battery power, and terminal-based escape objectives inside an underground power station.",
        tags: ["VR", "Survival Horror", "Resource Management"]
      },
      {
        id: "the-last-ritual",
        category: "vr",
        code: "DEV-13",
        title: "THE LAST RITUAL",
        status: "In Development",
        stage: "Early Development",
        engine: "Unity",
        targetPlatform: "Meta Quest 3 / 3S",
        summary:
          "A VR tower defense and deckbuilding project where you command a necromancer’s war table, summon creatures, and defend an altar.",
        tags: ["VR", "Tower Defense", "Deckbuilding"]
      },
      {
        id: "night-shift-0300-am",
        category: "vr",
        code: "DEV-14",
        title: "NIGHT SHIFT: 03:00 AM",
        status: "In Development",
        stage: "Pre-production",
        engine: "Unity",
        targetPlatform: "Meta Quest 3 / 3S",
        summary:
          "A psychological horror VR project set during the night shift at an isolated gas station. Follow a notebook of rules and investigate unsettling anomalies as the shift progresses.",
        tags: ["VR", "Psychological Horror", "Simulation"]
      }
    ]
  },

  music: {
    sectionLabel: "02 // SONIC OUTPUT",
    heading: "Music",
    intro:
      "Music by LOGMAT, combining rock, metal, industrial sounds, and synthesizers.",
    tagline:
      "Original electronic productions, heavy industrial textures, and hybrid analog composition.",

    // Dedicated streaming embeds with tab switching
    players: {
      spotify: {
        title: "Spotify Player",
        profileUrl: "https://open.spotify.com/artist/5Zq2V6HMOv0bzVRYX0ett6",
        profileLabel: "Open in Spotify",
        embedUrl:
          "https://open.spotify.com/embed/artist/5Zq2V6HMOv0bzVRYX0ett6?utm_source=generator&theme=0",
        height: 352
      },
      youtube: {
        profileUrl: "https://www.youtube.com/channel/UCRnczy8u7AKtmRj8u2XiNUw",
        profileLabel: "YouTube"
      },
      soundcloud: {
        title: "SoundCloud Player",
        profileUrl: "https://soundcloud.com/mat-rigozzi/tracks",
        profileLabel: "Open on SoundCloud",
        embedUrl:
          "https://w.soundcloud.com/player/?visual=false&url=https%3A%2F%2Fapi.soundcloud.com%2Fusers%2F83367280&show_artwork=true&color=%23ff4d00",
        height: 352
      }
    }
  },

  about: {
    sectionLabel: "03 // PROFILE",
    heading: "About",
    lead:
      "I’m Matías Agustín Delega, an independent game developer and music producer based in Buenos Aires, Argentina. I develop games and produce music as LOGMAT, combining interactive projects with audio production.",
    paragraphs: [
      "As LOGMAT, game development focuses on Unity game and level design, gameplay prototyping, and mobile and WebGL release workflows. Development pairs hands-on playtesting, manual QA, and regression reporting with AI-assisted development tools (Claude Code, Antigravity) and version control in GitHub.",
      "Audio work is backed by professional experience in independent music production, managing record labels (Butterfly Records, Reptile Sounds), and teaching Ableton Live, composition, sound design, mixing, and mastering."
    ],
    facts: [
      { label: "Name", value: "Matías Agustín Delega" },
      { label: "Brand", value: "LOGMAT" },
      { label: "Location", value: "Buenos Aires, Argentina" },
      { label: "Primary Engine", value: "Unity (Android & WebGL Releases)" },
      { label: "Audio Production", value: "Ableton Live (Sound Design, Mixing & Mastering)" },
      {
        label: "Education & Training",
        value:
          "Game Development with Unity (UGameStudios) · Advanced Music Production (ARJAUS) · Graphic Design (IAC)"
      }
    ],
    skills: [
      {
        category: "Game Development & Design",
        items: [
          "Unity",
          "Game & Level Design",
          "Gameplay Prototyping",
          "Mobile UI & Touch Controls",
          "Manual QA & Regression Reporting",
          "Android & WebGL Releases"
        ]
      },
      {
        category: "Music & Audio Production",
        items: [
          "Ableton Live",
          "Music Production",
          "Sound Design",
          "Mixing & Mastering",
          "Composition & Arrangement"
        ]
      },
      {
        category: "Tooling & Workflow",
        items: [
          "Git & GitHub",
          "AI-Assisted Dev (Claude Code, Antigravity)",
          "Graphic Design"
        ]
      }
    ]
  },

  contact: {
    sectionLabel: "04 // DIRECT CHANNELS",
    heading: "Contact",
    description:
      "Get in touch about game development opportunities, collaborations, or music production.",
    email: ["matiasrigozzi@gmail.com", "matr@btyrecords.com"],
    cvPath: "assets/docs/Matias_Agustin_Delega_CV_EN.pdf",
    cvLabel: "Download CV (PDF)",
    links: {
      github: "https://github.com/logmat-code",
      itchIo: "https://logmat.itch.io/",
      googlePlay: "https://play.google.com/store/apps/developer?id=LOGMAT",
      spotify: "https://open.spotify.com/artist/5Zq2V6HMOv0bzVRYX0ett6",
      soundcloud: "https://soundcloud.com/mat-rigozzi/tracks",
      youtube: "https://www.youtube.com/channel/UCRnczy8u7AKtmRj8u2XiNUw"
    }
  }
};
