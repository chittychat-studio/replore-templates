import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // src/engine is the vendored Cardzo engine (plain ES modules plus three.js); it is not linted here.
    ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts", "src/engine/**"],
  },
];

export default config;
