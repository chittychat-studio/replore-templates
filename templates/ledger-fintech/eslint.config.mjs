import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // The engine is plain, framework-neutral JavaScript shared by every Cardzo template.
    ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts", "src/engine/**"],
  },
];

export default config;
