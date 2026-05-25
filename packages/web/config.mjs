const stage = process.env.SST_STAGE || "dev"

export default {
  url: stage === "production" ? "https://apex.ai" : `https://${stage}.apex.ai`,
  console: stage === "production" ? "https://apex.ai/auth" : `https://${stage}.apex.ai/auth`,
  email: "contact@anoma.ly",
  socialCard: "https://social-cards.sst.dev",
  github: "https://github.com/apex-ai/apex",
  discord: "https://apex.ai/discord",
  headerLinks: [
    { name: "app.header.home", url: "/" },
    { name: "app.header.docs", url: "/docs/" },
  ],
}
