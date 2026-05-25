/**
 * Application-wide constants and configuration
 */
export const config = {
  // Base URL
  baseUrl: "https://apex.ai",

  // GitHub
  github: {
    repoUrl: "https://github.com/apex-ai/apex",
    starsFormatted: {
      compact: "160K",
      full: "160,000",
    },
  },

  // Social links
  social: {
    twitter: "https://x.com/Apex",
    discord: "https://discord.gg/Apex",
  },

  // Static stats (used on landing page)
  stats: {
    contributors: "900",
    commits: "13,000",
    monthlyUsers: "7.5M",
  },
} as const
