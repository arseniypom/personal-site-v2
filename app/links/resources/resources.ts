export type Resource = {
  title: string;
  sub: string;
  href: string;
  /** What the reader gets, shown on the card. */
  type: string;
  /** Extra words people may search for that aren't in the title or subtitle. */
  keywords: string;
};

/**
 * Newest first: the first NEW_COUNT go to the "New" section on their own.
 */
export const resources: Resource[] = [
  {
    title: 'The Apple design skill',
    sub: 'Find and fix what feels off in your app, using design rules from Apple’s talks',
    href: '/apple-design-skill',
    type: 'Skill',
    keywords: 'ui ux interface animation claude code',
  },
  {
    title: '5 new Claude features to try',
    sub: 'From phone widgets to your own apps, with something to try in each one',
    href: '/new-claude-features',
    type: 'Guide',
    keywords: 'widgets apps dictation apple watch voice',
  },
  {
    title: 'The retro skill',
    sub: 'Turns Claude’s mistakes into rules and checks, so they don’t happen again',
    href: '/retro',
    type: 'Skill',
    keywords: 'claude code rules mistakes memory',
  },
  {
    title: 'Build your own Mac cleaner',
    sub: 'The app from my video, with the full prompt to build it in Claude',
    href: '/mac-cleaner',
    type: 'Prompt',
    keywords: 'macos app storage disk space cleanup',
  },
  {
    title: 'Nano Banana 3 prompts',
    sub: 'Every image from the video and carousel, with a prompt to paste into Gemini',
    href: '/nano-banana',
    type: 'Prompts',
    keywords: 'gemini google image images photo picture generation',
  },
  {
    title: '5 niche Claude features',
    sub: 'From a monthly recap to mods, with a prompt to try each one',
    href: '/niche-claude',
    type: 'Guide',
    keywords: 'recap mods claude code tips',
  },
  {
    title: 'Set up your free Jarvis',
    sub: 'A free AI assistant built by Stanford researchers, with a prompt for each step',
    href: '/jarvis',
    type: 'Setup guide',
    keywords: 'openjarvis assistant agent voice email calendar briefing budget',
  },
  {
    title: 'My AI Editing Shortlist',
    sub: 'My picks for editing Reels, TikToks and Shorts',
    href: '/ai-editing-tools',
    type: 'Tool list',
    keywords: 'video capcut davinci resolve final cut premiere edits remotion descript opusclip submagic codex captions tools',
  },
  {
    title: 'The 2027 AI Watchlist',
    sub: '7 videos to help you think, learn and work better with AI',
    href: '/ai-watchlist',
    type: 'Video list',
    keywords: 'youtube video learn course',
  },
  {
    title: 'Level up your Claude',
    sub: 'Set up eight Claude features with ready-to-copy prompts',
    href: '/claude-at-100',
    type: 'Guide',
    keywords: 'claude setup settings prompts tips',
  },
  {
    title: '5 levels of Claude skills',
    sub: 'Teach Claude to do a task your way, with a prompt for each level',
    href: '/skills',
    type: 'Guide',
    keywords: 'claude code skill creator agents automation',
  },
  {
    title: 'AI Project Ideas for Beginners',
    sub: 'Small projects people built with AI for work and home',
    href: '/ai-beginner-projects',
    type: 'Project ideas',
    keywords: 'build apps vibe coding ideas inspiration',
  },
  {
    title: 'AI Model Tier List',
    sub: 'Compare OpenAI and Anthropic models by intelligence and cost',
    href: '/ai-models',
    type: 'Comparison',
    keywords: 'gpt chatgpt openai anthropic claude opus sonnet haiku fable astra price cheap best which model choose',
  },
  {
    title: 'Prepare your setup for Opus 5.6',
    sub: 'Audit your instructions in Claude Desktop and Claude Code',
    href: '/prompt-audit',
    type: 'Guide',
    keywords: 'claude.md prompts instructions audit model release',
  },
];

export const NEW_COUNT = 2;

/**
 * "Popular" section, in order; the covers of the first three also show on /links.
 * Picked by ManyChat automation runs on Dec 22, 2026: Opus 5.6 setup 1,103, Mac cleaner 59,
 * tier list 59, Jarvis 54 (next: editing tools 41, skills 40, Claude at 100 36).
 */
export const popularHrefs = ['/prompt-audit', '/mac-cleaner', '/ai-models', '/jarvis'];

export const popular = popularHrefs
  .map((href) => resources.find((r) => r.href === href))
  .filter((r): r is Resource => !!r);
