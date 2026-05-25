import { Config, ConfigProvider, Context, Effect, Layer } from "effect"
import { ConfigService } from "@/effect/config-service"

const bool = (name: string) => Config.boolean(name).pipe(Config.withDefault(false))
const positiveInteger = (name: string) =>
  Config.number(name).pipe(
    Config.map((value) => (Number.isInteger(value) && value > 0 ? value : undefined)),
    Config.orElse(() => Config.succeed(undefined)),
  )
const experimental = bool("Apex_EXPERIMENTAL")
const enabledByExperimental = (name: string) =>
  Config.all({ experimental, enabled: bool(name) }).pipe(Config.map((flags) => flags.experimental || flags.enabled))

export class Service extends ConfigService.Service<Service>()("@Apex/RuntimeFlags", {
  autoShare: bool("Apex_AUTO_SHARE"),
  pure: bool("Apex_PURE"),
  disableDefaultPlugins: bool("Apex_DISABLE_DEFAULT_PLUGINS"),
  disableChannelDb: bool("Apex_DISABLE_CHANNEL_DB"),
  disableEmbeddedWebUi: bool("Apex_DISABLE_EMBEDDED_WEB_UI"),
  disableExternalSkills: bool("Apex_DISABLE_EXTERNAL_SKILLS"),
  disableLspDownload: bool("Apex_DISABLE_LSP_DOWNLOAD"),
  skipMigrations: bool("Apex_SKIP_MIGRATIONS"),
  disableClaudeCodePrompt: Config.all({
    broad: bool("Apex_DISABLE_CLAUDE_CODE"),
    direct: bool("Apex_DISABLE_CLAUDE_CODE_PROMPT"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  disableClaudeCodeSkills: Config.all({
    broad: bool("Apex_DISABLE_CLAUDE_CODE"),
    direct: bool("Apex_DISABLE_CLAUDE_CODE_SKILLS"),
  }).pipe(Config.map((flags) => flags.broad || flags.direct)),
  enableExa: Config.all({
    experimental,
    enabled: bool("Apex_ENABLE_EXA"),
    legacy: bool("Apex_EXPERIMENTAL_EXA"),
  }).pipe(Config.map((flags) => flags.experimental || flags.enabled || flags.legacy)),
  enableParallel: Config.all({
    enabled: bool("Apex_ENABLE_PARALLEL"),
    legacy: bool("Apex_EXPERIMENTAL_PARALLEL"),
  }).pipe(Config.map((flags) => flags.enabled || flags.legacy)),
  enableExperimentalModels: bool("Apex_ENABLE_EXPERIMENTAL_MODELS"),
  enableQuestionTool: bool("Apex_ENABLE_QUESTION_TOOL"),
  experimentalScout: enabledByExperimental("Apex_EXPERIMENTAL_SCOUT"),
  experimentalBackgroundSubagents: enabledByExperimental("Apex_EXPERIMENTAL_BACKGROUND_SUBAGENTS"),
  experimentalLspTy: bool("Apex_EXPERIMENTAL_LSP_TY"),
  experimentalLspTool: enabledByExperimental("Apex_EXPERIMENTAL_LSP_TOOL"),
  experimentalOxfmt: enabledByExperimental("Apex_EXPERIMENTAL_OXFMT"),
  experimentalPlanMode: enabledByExperimental("Apex_EXPERIMENTAL_PLAN_MODE"),
  experimentalEventSystem: enabledByExperimental("Apex_EXPERIMENTAL_EVENT_SYSTEM"),
  experimentalWorkspaces: enabledByExperimental("Apex_EXPERIMENTAL_WORKSPACES"),
  experimentalIconDiscovery: enabledByExperimental("Apex_EXPERIMENTAL_ICON_DISCOVERY"),
  outputTokenMax: positiveInteger("Apex_EXPERIMENTAL_OUTPUT_TOKEN_MAX"),
  bashDefaultTimeoutMs: positiveInteger("Apex_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS"),
  experimentalNativeLlm: bool("Apex_EXPERIMENTAL_NATIVE_LLM"),
  client: Config.string("Apex_CLIENT").pipe(Config.withDefault("cli")),
}) {}

export type Info = Context.Service.Shape<typeof Service>

const emptyConfigLayer = Service.defaultLayer.pipe(
  Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
  Layer.orDie,
)

export const layer = (overrides: Partial<Info> = {}) =>
  Layer.effect(
    Service,
    Effect.gen(function* () {
      const flags = yield* Service
      return Service.of({ ...flags, ...overrides })
    }),
  ).pipe(Layer.provide(emptyConfigLayer))

export const defaultLayer = Service.defaultLayer.pipe(Layer.orDie)

export * as RuntimeFlags from "./runtime-flags"
