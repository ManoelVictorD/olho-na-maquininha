import { defineConfig } from "vitest/config";

// Coverage com threshold ratchet medido no nascimento (baseline A82):
// os pisos abaixo ficam logo abaixo do medido e só sobem.
export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/core/**/*.ts", "src/ui/**/*.ts"],
      exclude: ["src/main.ts"],
      reporter: ["text", "json-summary"],
      thresholds: {
        lines: 97,
        statements: 95,
        branches: 88,
        functions: 96,
      },
    },
  },
});
