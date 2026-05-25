declare global {
  const Apex_VERSION: string
  const Apex_CHANNEL: string
}

export const InstallationVersion = typeof Apex_VERSION === "string" ? Apex_VERSION : "local"
export const InstallationChannel = typeof Apex_CHANNEL === "string" ? Apex_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
