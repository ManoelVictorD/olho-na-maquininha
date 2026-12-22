import { defineConfig } from "vite";

// Base relativa ao repositório no GitHub Pages. Sem plugin de framework:
// a interface é TypeScript puro sobre o DOM, escolha justificada em
// docs/DESIGN.md (orçamento de celular e superfície pequena).
export default defineConfig({
  base: "/olho-na-maquininha/",
  build: {
    target: "es2022",
    sourcemap: false,
    assetsInlineLimit: 0,
  },
});
