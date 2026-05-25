interface ImportMetaEnv {
  readonly Apex_CHANNEL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module "virtual:Apex-server" {
  export namespace Server {
    export const listen: typeof import("../../../Apex/dist/types/src/node").Server.listen
    export type Listener = import("../../../Apex/dist/types/src/node").Server.Listener
  }
  export namespace Config {
    export const get: typeof import("../../../Apex/dist/types/src/node").Config.get
    export type Info = import("../../../Apex/dist/types/src/node").Config.Info
  }
  export namespace Log {
    export const init: typeof import("../../../Apex/dist/types/src/node").Log.init
  }
  export namespace Database {
    export const getPath: typeof import("../../../Apex/dist/types/src/node").Database.getPath
    export const Client: typeof import("../../../Apex/dist/types/src/node").Database.Client
  }
  export namespace JsonMigration {
    export type Progress = import("../../../Apex/dist/types/src/node").JsonMigration.Progress
    export const run: typeof import("../../../Apex/dist/types/src/node").JsonMigration.run
  }
  export const bootstrap: typeof import("../../../Apex/dist/types/src/node").bootstrap
}
