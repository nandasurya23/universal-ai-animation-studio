/**
 * UAAS MCP Server — Standards-compliant JSON-RPC 2.0 over stdio.
 * Supports: initialize, ping, tools/list, tools/call, resources/list, resources/read, prompts/list, prompts/get.
 */

import readline from "node:readline";
import {
  TOOL_DEFINITIONS,
  handleToolCall,
  listSpecFiles,
  listTemplateFiles,
} from "./tools.js";

export const SERVER_INFO = {
  name: "uaas-mcp",
  version: "11.2.0",
};

const PROMPTS = [
  {
    name: "uaas_start_project",
    description:
      "Start a new UAAS animation project in Creative Chat Mode (1 question at a time, supporting Indonesian Gaul Gue-Lu / English / Bilingual).",
    arguments: [
      { name: "idea", description: "Initial animation idea or topic", required: false },
      { name: "language", description: "Target video language (e.g., Indonesian Gaul Gue-Lu, English)", required: false },
    ],
  },
  {
    name: "uaas_dub_global",
    description:
      "Adapt an existing UAAS animation script into another global language with cultural transcreation and ±5% isochronous lip-sync timing.",
    arguments: [
      { name: "target_language", description: "Target language (e.g., English, Japanese, Spanish, Arabic)", required: true },
    ],
  },
  {
    name: "uaas_surgeon_fix",
    description:
      "Run Surgeon Mode to fix specific defects in a rendered MP4 while locking unaffected scenes and running full 8-department regression QC.",
    arguments: [
      { name: "defects", description: "Exact timestamps and issues to fix", required: true },
    ],
  },
];

function sendMessage(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function sendResult(id, result) {
  sendMessage({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message, data) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  sendMessage({ jsonrpc: "2.0", id, error });
}

async function handleRequest(req) {
  const { id, method, params = {} } = req;

  // Notifications have no id and expect no response
  if (id === undefined || id === null) {
    return;
  }

  switch (method) {
    case "initialize": {
      const protocolVersion = params.protocolVersion || "2024-11-05";
      sendResult(id, {
        protocolVersion,
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
        serverInfo: SERVER_INFO,
      });
      return;
    }

    case "ping": {
      sendResult(id, {});
      return;
    }

    case "tools/list": {
      sendResult(id, { tools: TOOL_DEFINITIONS });
      return;
    }

    case "tools/call": {
      const toolName = params.name;
      const toolArgs = params.arguments || {};
      const outcome = await handleToolCall(toolName, toolArgs);
      sendResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(outcome.data, null, 2),
          },
        ],
        ...(outcome.isError ? { isError: true } : {}),
      });
      return;
    }

    case "resources/list": {
      const specResources = listSpecFiles().map((file) => ({
        uri: `uaas://specs/${file}`,
        name: file,
        description: `UAAS Production Specification: ${file}`,
        mimeType: "text/markdown",
      }));
      const tplResources = listTemplateFiles().map((file) => ({
        uri: `uaas://templates/${file}`,
        name: file,
        description: `UAAS Production Template: ${file}`,
        mimeType: "text/markdown",
      }));
      sendResult(id, { resources: [...specResources, ...tplResources] });
      return;
    }

    case "resources/read": {
      const uri = String(params.uri || "");
      const specMatch = uri.match(/^uaas:\/\/specs\/(.+)$/);
      const tplMatch = uri.match(/^uaas:\/\/templates\/(.+)$/);
      if (!specMatch && !tplMatch) {
        sendError(id, -32602, `Unsupported resource URI: ${uri}`);
        return;
      }
      const outcome = await handleToolCall("uaas_read_spec", {
        kind: specMatch ? "spec" : "template",
        name: specMatch ? specMatch[1] : tplMatch[1],
      });
      if (outcome.isError) {
        sendError(id, -32602, outcome.data.error);
        return;
      }
      sendResult(id, {
        contents: [
          {
            uri,
            mimeType: "text/markdown",
            text: outcome.data.content,
          },
        ],
      });
      return;
    }

    case "prompts/list": {
      sendResult(id, { prompts: PROMPTS });
      return;
    }

    case "prompts/get": {
      const pName = params.name;
      const pArgs = params.arguments || {};
      if (pName === "uaas_start_project") {
        sendResult(id, {
          description: "Start a new UAAS animation project",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Start a new UAAS animation project in effortless auto-director mode (just like Gemini Apps @uaas). Mirror my casual vibe, ask ONLY 1 short question at a time with A/B/C/D choices (zero jargon), and once I say "Gas!", automatically run the entire pipeline (uaas_select_engines, uaas_init_project, uaas_gemini_tts, uaas_audio_master_clock, visual assets, uaas_blender_render / FFmpeg, and uaas_qc_inspect_mp4) with 10%->100% progress updates until the verified MP4 is ready. Initial idea: ${pArgs.idea || "(ask me)"}. Language/register preference: ${pArgs.language || "(ask me — include Indonesian Gaul Gue-Lu option)"}.`,
              },
            },
          ],
        });
        return;
      }
      if (pName === "uaas_dub_global") {
        sendResult(id, {
          description: "Global dubbing & cultural transcreation workflow",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Load spec 34 via uaas_read_spec and adapt my animation script into ${pArgs.target_language || "English"} using cultural transcreation, ±5% isochronous timing, and Audio-First Master Clock lip-sync re-sync.`,
              },
            },
          ],
        });
        return;
      }
      if (pName === "uaas_surgeon_fix") {
        sendResult(id, {
          description: "Surgeon Mode targeted MP4 repair",
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: `Enter UAAS Surgeon Mode. Fix ONLY these defects while locking all working scenes and running full 8-department regression QC via uaas_qc_inspect_mp4: ${pArgs.defects || "(ask me for timestamps and defects)"}.`,
              },
            },
          ],
        });
        return;
      }
      sendError(id, -32602, `Unknown prompt: ${pName}`);
      return;
    }

    default: {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  }
}

export function startMcpServer() {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const parsed = JSON.parse(trimmed);
      Promise.resolve(handleRequest(parsed)).catch((err) => {
        sendError(parsed?.id ?? null, -32603, "Internal error", String(err?.message || err));
      });
    } catch (err) {
      sendError(null, -32700, "Parse error", String(err?.message || err));
    }
  });

  rl.on("close", () => {
    process.exit(0);
  });
}
