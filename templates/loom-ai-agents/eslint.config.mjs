import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // src/engine is the shared Cardzo engine (plain ES modules plus vendored three.js); it is
    // checked in the engine itself, not here.
    ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts", "src/engine/**"],
  },
];

export default config;
