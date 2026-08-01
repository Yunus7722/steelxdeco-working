import { defineConfig } from "@lovable.dev/vite-tanstack-config";
// import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

export default defineConfig({
  vite: {
    plugins: [
      // ❌ disable this (causing crash)
      // mcpPlugin()
    ],
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});