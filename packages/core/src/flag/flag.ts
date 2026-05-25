import { Config } from "effect"

function truthy(key: string) {
  const value = (process.env["APEX_" + key.slice(9)] ?? process.env[key])?.toLowerCase()
  return value === "true" || value === "1"
}

function env(key: string): string | undefined {
  return process.env["APEX_" + key.slice(9)] ?? process.env[key]
}

function apexConfig(key: string) {
  return Config.boolean("APEX_" + key.slice(9)).pipe(
    Config.orElse(() => Config.boolean(key)),
    Config.withDefault(false),
  )
}

const Apex_EXPERIMENTAL = truthy("Apex_EXPERIMENTAL")
const copy = env("Apex_EXPERIMENTAL_DISABLE_COPY_ON_SELECT")

export const Flag = {
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env["OTEL_EXPORTER_OTLP_ENDPOINT"],
  OTEL_EXPORTER_OTLP_HEADERS: process.env["OTEL_EXPORTER_OTLP_HEADERS"],

  Apex_AUTO_HEAP_SNAPSHOT: truthy("Apex_AUTO_HEAP_SNAPSHOT"),
  Apex_GIT_BASH_PATH: env("Apex_GIT_BASH_PATH"),
  Apex_CONFIG: env("Apex_CONFIG"),
  Apex_CONFIG_CONTENT: env("Apex_CONFIG_CONTENT"),
  Apex_DISABLE_AUTOUPDATE: truthy("Apex_DISABLE_AUTOUPDATE"),
  Apex_ALWAYS_NOTIFY_UPDATE: truthy("Apex_ALWAYS_NOTIFY_UPDATE"),
  Apex_DISABLE_PRUNE: truthy("Apex_DISABLE_PRUNE"),
  Apex_DISABLE_TERMINAL_TITLE: truthy("Apex_DISABLE_TERMINAL_TITLE"),
  Apex_SHOW_TTFD: truthy("Apex_SHOW_TTFD"),
  Apex_DISABLE_AUTOCOMPACT: truthy("Apex_DISABLE_AUTOCOMPACT"),
  Apex_DISABLE_MODELS_FETCH: truthy("Apex_DISABLE_MODELS_FETCH"),
  Apex_DISABLE_MOUSE: truthy("Apex_DISABLE_MOUSE"),
  Apex_FAKE_VCS: env("Apex_FAKE_VCS"),
  Apex_SERVER_PASSWORD: env("Apex_SERVER_PASSWORD"),
  Apex_SERVER_USERNAME: env("Apex_SERVER_USERNAME"),

  // Experimental
  Apex_EXPERIMENTAL_FILEWATCHER: apexConfig("Apex_EXPERIMENTAL_FILEWATCHER"),
  Apex_EXPERIMENTAL_DISABLE_FILEWATCHER: apexConfig("Apex_EXPERIMENTAL_DISABLE_FILEWATCHER"),
  Apex_EXPERIMENTAL_DISABLE_COPY_ON_SELECT:
    copy === undefined ? process.platform === "win32" : truthy("Apex_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"),
  Apex_MODELS_URL: env("Apex_MODELS_URL"),
  Apex_MODELS_PATH: env("Apex_MODELS_PATH"),
  Apex_DB: env("Apex_DB"),

  Apex_WORKSPACE_ID: env("Apex_WORKSPACE_ID"),
  Apex_EXPERIMENTAL_WORKSPACES: Apex_EXPERIMENTAL || truthy("Apex_EXPERIMENTAL_WORKSPACES"),

  // Evaluated at access time (not module load) because tests, the CLI, and
  // external tooling set these env vars at runtime.
  get Apex_DISABLE_PROJECT_CONFIG() {
    return truthy("Apex_DISABLE_PROJECT_CONFIG")
  },
  get Apex_TUI_CONFIG() {
    return env("Apex_TUI_CONFIG")
  },
  get Apex_CONFIG_DIR() {
    return env("Apex_CONFIG_DIR")
  },
  get Apex_PURE() {
    return truthy("Apex_PURE")
  },
  get Apex_PERMISSION() {
    return env("Apex_PERMISSION")
  },
  get Apex_PLUGIN_META_FILE() {
    return env("Apex_PLUGIN_META_FILE")
  },
  get Apex_CLIENT() {
    return env("Apex_CLIENT") ?? "cli"
  },
}
