import nkzw from "@nkzw/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  test: {
    include: ["src/**/*.test.ts"],
  },
  fmt: {
    ignorePatterns: ["public/draco/**"],
  },
  lint: {
    extends: [nkzw],
    env: nkzw.env ?? {},
    ignorePatterns: ["dist/**", "public/draco/**", "src/pages.gen.ts"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    overrides: [
      {
        files: ["src/features/diorama/**/*.tsx"],
        rules: {
          "react/no-unknown-property": ["error", { ignore: ["args", "attach", "object"] }],
        },
      },
    ],
    options: { typeAware: true, typeCheck: true },
  },
});
