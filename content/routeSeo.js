export const SITE_CONTENT_UPDATED = '2026-10-28';
export const DEFAULT_SOCIAL_IMAGE = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200';

export const SPACEBAR_CLICKER_2_OFFLINE_DESCRIPTION = 'After at least 60 seconds away with automatic production, reopening the game can credit up to 12 hours at the saved base automatic rate. Overdrive is only counted for the time it was active if you switch tabs while the game stays open.';

export const CORE_ROUTE_META = [
  { route: '/space-clicker-games', view: 'space-clicker-games', title: 'Space Clicker Games Collection — Play More Games', description: 'Explore a curated collection of playable space games, including an open-source solar-system clicker and our mining and colony simulations.', h1: 'Space Clicker Games Collection', primaryIntent: 'space clicker games collection' },
  { route: '/play/mass', view: 'play/mass', title: 'Play Mass — Solar System Clicker | Space Clicker Game', description: 'Play Mass on this site: generate mass, buy planets and build automatic income. Includes controls, a beginner guide, session limits and MIT license credits.', h1: 'Mass — Build a Solar System', primaryIntent: 'play mass solar system clicker' },
  {
    route: '/',
    view: 'home',
    title: 'Space Clicker – Free Space Clicker Game Online',
    description: 'Play Space Clicker free online. Mine Stardust, automate production, manage Heat Flux, catch Golden Comets, and reset for permanent Dark Matter upgrades.',
    h1: 'Space Clicker Game',
    primaryIntent: 'space clicker'
  },
  {
    route: '/game/galaxy_miner',
    view: 'game',
    gameId: 'galaxy_miner',
    title: 'Galaxy Miner – Space Mining Idle Clicker Online',
    description: 'Play Galaxy Miner online: mine Stardust, automate a space economy, manage Heat Flux, catch Golden Comets, and reset for permanent Dark Matter upgrades.',
    h1: 'Galaxy Miner',
    primaryIntent: 'galaxy miner',
    socialImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1200',
    genres: ['Clicker', 'Incremental', 'Idle', 'Sci-Fi']
  },
  {
    route: '/game/mars_colony',
    view: 'game',
    gameId: 'mars_colony',
    title: 'Mars Colony Idle - Free Space Strategy Game',
    description: 'Build and balance a browser-based Mars colony with Oxygen, Food, Energy, population growth, and automated resource production.',
    h1: 'Mars Colony Idle',
    primaryIntent: 'mars colony idle',
    socialImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1200',
    genres: ['Idle', 'Management', 'Strategy', 'Simulation']
  },
  {
    route: '/game/star_defense',
    view: 'game',
    gameId: 'star_defense',
    title: 'Star Defense - Free Space Defense Clicker',
    description: 'Defend your mothership from alien waves, click enemies for direct damage, and upgrade auto-turrets in a browser defense game.',
    h1: 'Star Defense',
    primaryIntent: 'star defense clicker',
    socialImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
    genres: ['Clicker', 'Defense', 'Action', 'Sci-Fi']
  },
  {
    route: '/game/merge_ships',
    view: 'game',
    gameId: 'merge_ships',
    title: 'Merge Spaceships - Free Browser Merge Game',
    description: 'Merge matching ships, deploy stronger vessels to orbit, earn automatic Credits, and recover up to 24 hours of capped offline fleet income.',
    h1: 'Merge Spaceships',
    primaryIntent: 'merge spaceships game',
    socialImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1200',
    genres: ['Merge', 'Idle', 'Casual', 'Collection']
  },
  {
    route: '/game/gravity_idle',
    view: 'game',
    gameId: 'gravity_idle',
    title: 'Gravity Idle - Free Physics Idle Game',
    description: 'Play Gravity Idle: automate orbital cannons, curve projectiles through a gravity well, earn Matter, and recover up to 24 hours of capped offline progress.',
    h1: 'Gravity Idle',
    primaryIntent: 'gravity idle',
    socialImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1200',
    genres: ['Idle', 'Physics', 'Simulation', 'Sci-Fi']
  },
  {
    route: '/game/deep_signal',
    view: 'game',
    gameId: 'deep_signal',
    title: 'Deep Space Signal - Signal Decoding Idle Game',
    description: 'Scan radio frequencies, manage Energy, decrypt transmissions, analyze faction data, and automate signal hunting in this browser idle simulation.',
    h1: 'Deep Space Signal',
    primaryIntent: 'deep space signal game',
    socialImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    genres: ['Idle', 'Simulation', 'Signal Decoding', 'Sci-Fi']
  },
  {
    route: '/spacebar-games',
    view: 'spacebar-games',
    title: 'Spacebar Games - Clicker, Counter & CPS Tests',
    description: 'Play free spacebar games online: Spacebar Clicker, Spacebar Counter, timed CPS tests, a 100-click sprint and instant browser play.',
    h1: 'Spacebar Games',
    primaryIntent: 'spacebar games',
    socialImage: 'https://spaceclickergame.com/og/spacebar-games.svg'
  },
  {
    route: '/spacebar-clicker-2',
    view: 'spacebar-clicker-2',
    title: 'Spacebar Clicker 2 - Upgraded Idle Space Bar Game',
    description: 'Play Spacebar Clicker 2, an enhanced browser idle game with Overdrive, auto-production, upgrades, offline earnings and Nova Core ascension.',
    h1: 'Spacebar Clicker 2',
    primaryIntent: 'spacebar clicker 2',
    socialImage: 'https://spaceclickergame.com/og/spacebar-clicker-2.svg'
  },
  {
    route: '/spacebar-clicker',
    view: 'spacebar-clicker',
    title: 'Spacebar Clicker – Free Space Bar Clicker Game Online',
    description: 'Play Spacebar Clicker free online. Press Space, track CPS, buy upgrades, automate production and prestige for Quantum Keys. No download or account.',
    h1: 'Spacebar Clicker',
    primaryIntent: 'spacebar clicker',
    socialImage: 'https://spaceclickergame.com/og/spacebar-clicker.svg'
  },
  {
    route: '/spacebar-counter',
    view: 'spacebar-counter',
    title: 'Spacebar Counter - Count Space Bar Presses & CPS',
    description: 'Use a free untimed Spacebar Counter with a saved current total, minus-one correction, editable starting value, live CPS and local highest total.',
    h1: 'Spacebar Counter',
    primaryIntent: 'spacebar counter',
    socialImage: 'https://spaceclickergame.com/og/spacebar-counter.svg'
  },
  {
    route: '/spacebar-clicker-test',
    view: 'spacebar-clicker-test',
    title: 'Spacebar Clicker Test - Space Bar CPS & Speed Test',
    description: 'Test spacebar speed with timed and 100-click modes. Track average CPS, press interval, peak CPS, personal bests and recent local results.',
    h1: 'Spacebar Clicker Test',
    primaryIntent: 'spacebar clicker test',
    socialImage: 'https://spaceclickergame.com/og/spacebar-clicker-test.svg'
  },
  {
    route: '/compare',
    view: 'compare',
    title: 'Space Clicker Game vs Classic Incremental Games: Feature Comparison',
    description: 'Compare gameplay structure, automation, progression and reset systems, events, and presentation across Space Clicker Game and well-known incremental games.',
    h1: 'Space Clicker Feature Comparison',
    primaryIntent: 'space clicker comparison'
  },
  {
    route: '/achievements',
    view: 'achievements',
    title: 'Galaxy Miner Milestones & Progress Tracker | Space Clicker Game',
    description: 'Track Galaxy Miner mining, automation, and Dark Matter milestones from your local browser save.',
    h1: 'Galaxy Miner Milestones',
    primaryIntent: 'galaxy miner milestones',
    socialImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1200'
  },
  {
    route: '/blog',
    view: 'blog',
    title: 'Space Clicker Game Blog - Guides & Strategy',
    description: 'Read guides, mechanics explainers and strategy articles for space clicker and incremental browser games.',
    h1: 'Space Clicker Game Blog',
    primaryIntent: 'space clicker blog'
  },
  {
    route: '/about',
    view: 'about',
    title: 'About | Space Clicker Game',
    description: 'Learn about SpaceClickerGame.com and its free browser-based clicker, idle and spacebar experiences.',
    h1: 'About Space Clicker Game',
    primaryIntent: 'about space clicker game'
  },
  {
    route: '/contact',
    view: 'contact',
    title: 'Contact | Space Clicker Game',
    description: 'Contact SpaceClickerGame.com for player support, bug reports, feedback, business, advertising, or press questions.',
    h1: 'Contact Space Clicker Game',
    primaryIntent: 'contact space clicker game'
  },
  {
    route: '/privacy',
    view: 'privacy',
    title: 'Privacy Policy | Space Clicker Game',
    description: 'Read how SpaceClickerGame.com handles browser-local game saves, exported save codes, hosting requests, analytics, and advertising technologies.',
    h1: 'Privacy Policy',
    primaryIntent: 'space clicker privacy policy'
  },
  {
    route: '/terms',
    view: 'terms',
    title: 'Terms of Service | Space Clicker Game',
    description: 'Read the terms that apply when using SpaceClickerGame.com and its browser-based games and tools.',
    h1: 'Terms of Service',
    primaryIntent: 'space clicker terms of service'
  },
  {
    route: '/cookies',
    view: 'cookies',
    title: 'Cookie & Local Storage Settings | Space Clicker Game',
    description: 'Learn how SpaceClickerGame.com uses browser localStorage for game progress and what clearing site storage does to local saves.',
    h1: 'Cookie & Local Storage Settings',
    primaryIntent: 'space clicker local storage'
  },
  {
    route: '/sitemap',
    view: 'sitemap',
    title: 'HTML Sitemap | Space Clicker Game',
    description: 'Browse the main games, Spacebar tools, guides, support pages, and legal resources available on SpaceClickerGame.com.',
    h1: 'HTML Sitemap',
    primaryIntent: 'space clicker sitemap'
  }
];

export const CORE_ROUTE_META_BY_PATH = Object.fromEntries(
  CORE_ROUTE_META.map((meta) => [meta.route, meta])
);

export const GAME_ROUTE_META_BY_ID = Object.fromEntries(
  CORE_ROUTE_META
    .filter((meta) => meta.gameId)
    .map((meta) => [meta.gameId, meta])
);

export const VIEW_ROUTE_PATHS = Object.fromEntries(
  CORE_ROUTE_META
    .filter((meta) => meta.view !== 'game')
    .map((meta) => [meta.view, meta.route])
);
