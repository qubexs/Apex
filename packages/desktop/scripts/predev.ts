import { $ } from "bun"

await $`bun ./scripts/copy-icons.ts ${process.env.Apex_CHANNEL ?? "dev"}`

await $`cd ../Apex && bun script/build-node.ts`
