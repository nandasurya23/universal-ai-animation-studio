#!/usr/bin/env node
/**
 * UAAS MCP Server CLI entry point (stdio JSON-RPC 2.0).
 * Compatible with Antigravity, Claude Desktop, Claude Code, and OpenAI Codex CLI.
 */

import { startMcpServer, SERVER_INFO } from "../src/server.js";

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  process.stderr.write(
    [
      `${SERVER_INFO.name} v${SERVER_INFO.version} — Universal AI Animation Studio MCP Server`,
      "",
      "Usage:",
      "  npx -y github:nandasurya23/universal-ai-animation-studio",
      "  npx -y uaas-mcp",
      "  uaas-mcp [--version | --help]",
      "",
      "Runs an MCP JSON-RPC 2.0 server over stdio for Antigravity, Claude Desktop,",
      "Claude Code, and OpenAI Codex CLI.",
      "License: CC BY-NC-ND 4.0 — Copyright (c) 2026 nandasurya23 (100% Free, Not For Sale)",
      "",
    ].join("\n")
  );
  process.exit(0);
}

if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(`${SERVER_INFO.version}\n`);
  process.exit(0);
}

startMcpServer();
