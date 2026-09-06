import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      // El plugin "jsx-a11y" ya viene registrado por eslint-config-next; aquí
      // activamos media-has-caption. Los videos de Demos son decorativos con
      // descripción en <figcaption>; la directiva eslint-disable en el JSX es
      // la excepción declarada.
      "jsx-a11y/media-has-caption": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
