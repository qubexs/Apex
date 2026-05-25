// @ts-nocheck

import { Apex } from "@apex-ai/core"
import { ReadTool } from "@apex-ai/core/tools"

const Apex = Apex.make({})

Apex.tool.add(ReadTool)

Apex.tool.add({
  name: "bash",
  schema: {
    type: "object",
    properties: {
      command: {
        type: "string",
        description: "The command to run.",
      },
    },
    required: ["command"],
  },
  execute(input, ctx) {},
})

Apex.auth.add({
  provider: "openai",
  type: "api",
  value: process.env.OPENAI_API_KEY,
})

Apex.agent.add({
  name: "build",
  permissions: [],
  model: {
    id: "gpt-5-5",
    provider: "openai",
    variant: "xhigh",
  },
})

const sessionID = await Apex.session.create({
  agent: "build",
})

Apex.subscribe((event) => {
  console.log(event)
})

await Apex.session.prompt({
  sessionID,
  text: "hey what is up",
})

await Apex.session.prompt({
  sessionID,
  text: "what is up with this",
  files: [
    {
      mime: "image/png",
      uri: "data:image/png;base64,xxxx",
    },
  ],
})

await Apex.session.wait()

console.log(await Apex.session.messages(sessionID))
