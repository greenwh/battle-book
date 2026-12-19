import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Player Foundational Guide',
  description: 'Whiteout Survival reference for State 4105 and beyond — events, heroes, combat, and strategy.',
  base: '/battle-book/',
  lastUpdated: true,
  cleanUrls: true,
  appearance: 'dark',
  ignoreDeadLinks: ['/MANIFEST.md', '/MANIFEST'],

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/battle-book/icons/favicon.png' }],
    ['link', { rel: 'manifest', href: '/battle-book/manifest.webmanifest' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/battle-book/icons/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#0d0f14' }],
    ['meta', { name: 'robots', content: 'index,follow' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Player Foundational Guide' }],
    ['meta', { property: 'og:description', content: 'Whiteout Survival reference — events, heroes, combat, and strategy.' }],
    ['meta', { property: 'og:url', content: 'https://greenwh.github.io/battle-book/' }],
    ['meta', { property: 'og:image', content: 'https://greenwh.github.io/battle-book/og-image.jpg' }],
    ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Player Foundational Guide — Whiteout Survival reference for State 4105' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Player Foundational Guide' }],
    ['meta', { name: 'twitter:description', content: 'Whiteout Survival reference — events, heroes, combat, and strategy.' }],
    ['meta', { name: 'twitter:image', content: 'https://greenwh.github.io/battle-book/og-image.jpg' }],
  ],

  themeConfig: {
    logo: { src: '/icons/logo.png', alt: 'Player Guide' },
    siteTitle: 'Player Guide',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Events', link: '/events/' },
      { text: 'Strategy', link: '/strategy/' },
      { text: 'Troops', link: '/troops/' },
      { text: 'Combat', link: '/combat/' },
      { text: 'Reference', link: '/reference/glossary' },
    ],

    sidebar: {
      '/events/': [
        {
          text: 'Events',
          items: [
            { text: 'Event Hub', link: '/events/' },
            {
              text: 'SvS (State of Power)',
              collapsed: false,
              items: [
                { text: 'Overview & Strategy', link: '/events/svs/overview' },
                { text: 'Prep Checklist', link: '/events/svs/prep-checklist' },
              ],
            },
            { text: 'Alliance Championship', link: '/events/alliance-championship' },
            { text: 'Bear Trap', link: '/events/bear-trap' },
            { text: 'Canyon Clash', link: '/events/canyon-clash' },
            { text: 'Crazy Joe', link: '/events/crazy-joe' },
            { text: 'Endless Trials', link: '/events/endless-trials' },
            { text: 'Fishing Tournament', link: '/events/fishing-tournament' },
            { text: 'Foundry Battle', link: '/events/foundry-battle' },
            { text: 'Frostfire Mine', link: '/events/frostfire-mine' },
            { text: 'Hall of Chiefs', link: '/events/hall-of-chiefs' },
            { text: 'King of Icefield', link: '/events/king-of-icefield' },
            { text: 'Mercenary Prestige', link: '/events/mercenary-prestige' },
            { text: 'Snowbusters', link: '/events/snowbusters' },
            { text: 'Sunfire Castle Battle', link: '/events/sunfire-castle' },
            { text: 'Winter Siege', link: '/events/winter-siege' },
          ],
        },
      ],
      '/strategy/': [
        {
          text: 'Strategy',
          items: [
            { text: 'Strategy Hub', link: '/strategy/' },
            { text: 'Power Priority', link: '/strategy/power-priority' },
            { text: 'Power Audit Checklist', link: '/strategy/power-checklist' },
            { text: 'Research (Technology)', link: '/strategy/research' },
            { text: 'Furnace 20→30', link: '/strategy/furnace' },
            { text: 'Fire Crystal (FC1→FC10)', link: '/strategy/fire-crystal' },
            { text: 'FC6 Readiness', link: '/strategy/fc6' },
            { text: 'Crystal Laboratory', link: '/strategy/crystal-laboratory' },
            { text: 'Wish Station', link: '/strategy/wish-station' },
            { text: 'War Academy (T11)', link: '/strategy/war-academy' },
            {
              text: 'Daybreak Island',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/strategy/island/' },
                { text: 'Building Priorities', link: '/strategy/island/buildings' },
                { text: 'Decoration Strategy', link: '/strategy/island/decorations' },
                { text: 'Progression Guide', link: '/strategy/island/progression' },
              ],
            },
            {
              text: 'Heroes',
              collapsed: false,
              items: [
                { text: 'Hero Hub', link: '/strategy/heroes/' },
                { text: 'Hero Roster', link: '/strategy/heroes/roster' },
                { text: 'Development Roadmap', link: '/strategy/heroes/development-roadmap' },
                { text: 'Flint', link: '/strategy/heroes/flint' },
                { text: 'Logan', link: '/strategy/heroes/logan' },
                { text: 'Molly', link: '/strategy/heroes/molly' },
                { text: 'Mia', link: '/strategy/heroes/mia' },
                { text: 'Bahiti', link: '/strategy/heroes/bahiti' },
                { text: 'Alonzo', link: '/strategy/heroes/alonzo' },
                { text: 'Greg', link: '/strategy/heroes/greg' },
                { text: 'Ahmose', link: '/strategy/heroes/ahmose' },
                { text: 'Reina', link: '/strategy/heroes/reina' },
                { text: 'Lynn', link: '/strategy/heroes/lynn' },
                { text: 'Philly', link: '/strategy/heroes/philly' },
                { text: 'Hector', link: '/strategy/heroes/hector' },
                { text: 'Norah', link: '/strategy/heroes/norah' },
                { text: 'Gwen', link: '/strategy/heroes/gwen' },
              ],
            },
            {
              text: 'Gear',
              collapsed: false,
              items: [
                { text: 'Gear Hub', link: '/strategy/gear/' },
                { text: 'Hero Gear', link: '/strategy/gear/hero-gear' },
                { text: 'Ascension & Empowerment', link: '/strategy/gear/ascension-empowerment' },
                { text: 'Reforge Strategy', link: '/strategy/gear/reforge' },
                { text: 'Mythic Transfer', link: '/strategy/gear/mythic-transfer' },
                { text: 'Chief Gear', link: '/strategy/gear/chief-gear' },
                { text: 'Chief Gear Costs', link: '/strategy/gear/chief-gear-costs' },
                { text: 'Chief Charms', link: '/strategy/gear/chief-charms' },
              ],
            },
            {
              text: 'Pets',
              collapsed: false,
              items: [
                { text: 'Pet Hub', link: '/strategy/pets/' },
                { text: 'Combat Pets', link: '/strategy/pets/combat-pets' },
                { text: 'Pet Upgrade Costs', link: '/strategy/pets/upgrade-costs' },
              ],
            },
            {
              text: 'Dawn Academy',
              collapsed: false,
              items: [
                { text: 'Overview', link: '/strategy/dawn-academy/' },
                { text: 'The Experts', link: '/strategy/dawn-academy/experts' },
                { text: 'Trek Guide', link: '/strategy/dawn-academy/trek-guide' },
                { text: 'Tundra Trek Choices', link: '/strategy/dawn-academy/tundra-trek-choices' },
                { text: 'Resources', link: '/strategy/dawn-academy/resources' },
              ],
            },
          ],
        },
      ],
      '/combat/': [
        {
          text: 'Combat',
          items: [
            { text: 'Combat Hub', link: '/combat/' },
            { text: 'Rally Mechanics', link: '/combat/rally-mechanics' },
            { text: 'Rally Joining', link: '/combat/rally-joining' },
            { text: 'Scout Reports', link: '/combat/scout-reports' },
            { text: 'Battle Reports', link: '/combat/battle-reports' },
            { text: 'Reading Battle Reports', link: '/combat/reading-reports' },
            { text: 'Garrison Captain', link: '/combat/garrison-captain' },
            { text: 'Garrison Swap', link: '/combat/garrison-swap' },
            { text: 'Troop Replenishment', link: '/combat/troop-replenishment' },
            { text: 'Pet Buffs', link: '/combat/pet-buffs' },
            { text: 'Pre-Battle Checklist', link: '/combat/pre-battle-checklist' },
          ],
        },
      ],
      '/troops/': [
        {
          text: 'Troops',
          items: [
            { text: 'Troops Hub', link: '/troops/' },
            { text: 'Troop Ratios', link: '/troops/ratios' },
          ],
        },
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [
            { text: 'Glossary', link: '/reference/glossary' },
            { text: 'Server Timeline', link: '/reference/server-timeline' },
            { text: 'Changelog', link: '/reference/changelog' },
          ],
        },
      ],
      '/orientation/': [
        {
          text: 'Orientation',
          items: [
            { text: 'New Member', link: '/orientation/new-member' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/greenwh/battle-book' },
    ],

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    editLink: {
      pattern: 'https://github.com/greenwh/battle-book/edit/main/docs/:path',
      text: 'Suggest an edit on GitHub',
    },

    footer: {
      message: 'Player Foundational Guide · State 4105 · Whiteout Survival reference · Best information available — verify against in-game changes.',
      copyright: 'Built with VitePress · Hosted on GitHub Pages',
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    lastUpdatedText: 'Last updated',
  },
})
