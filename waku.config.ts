import mdx from "@mdx-js/rollup";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "waku/config";

export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      {
        enforce: "pre",
        ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter] }),
      },
      react(),
      babel({ presets: [reactCompilerPreset()] }),
    ],
  },
});
