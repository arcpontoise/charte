import js from "@eslint/js";
import globals from "globals";

export default [
  // js/menu.js is generated from src/ and from menu.yaml and recherche.yaml
  { ignores: ["js/**", "node_modules/**", "_site/**"] },
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: { ...globals.browser, ARC_MENU: "readonly", ARC_RECHERCHE: "readonly" },
    },
    rules: {
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error",
    },
  },
];
