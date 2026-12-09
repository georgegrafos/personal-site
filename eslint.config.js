import eslintPluginAstro from "eslint-plugin-astro";
import jsxA11yX from "eslint-plugin-jsx-a11y-x";

export default [
  ...eslintPluginAstro.configs.recommended,
  ...jsxA11yX.configs.recommended,
];
