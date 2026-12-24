/** ESLint configuration for the TypeScript and Vue sources. */
import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import globals from "globals";
import ts from "typescript-eslint";

export default ts.config(
  { ignores: ["dist/"] },
  js.configs.recommended,
  ts.configs.recommended,
  vue.configs["flat/essential"],
  {
    files: ["**/*.{ts,vue}"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { parser: ts.parser },
    },
    rules: { "vue/multi-word-component-names": "off" },
  },
);
