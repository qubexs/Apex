export * from "./client.js"
export * from "./server.js"

import { createApexClient } from "./client.js"
import { createApexServer } from "./server.js"
import type { ServerOptions } from "./server.js"

export * as data from "./data.js"

export async function createApex(options?: ServerOptions) {
  const server = await createApexServer({
    ...options,
  })

  const client = createApexClient({
    baseUrl: server.url,
  })

  return {
    client,
    server,
  }
}
