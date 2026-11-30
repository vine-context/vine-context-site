import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// The artwork's version, added to its URLs. Raise it after changing the files
// in public/art/ so browsers fetch the new ones (they are cached for a week).
const ART = "2";

const artVersion: Plugin = {
  name: "art-version",
  config: () => ({ define: { "import.meta.env.VITE_ART": JSON.stringify(ART) } }),
  transformIndexHtml: { order: "pre", handler: (html) => html.replaceAll("%VITE_ART%", ART) },
};

export default defineConfig({
  plugins: [react(), artVersion],
  build: { outDir: "dist", sourcemap: false },
});
