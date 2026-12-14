import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Frontera frontend / backend (ver ARQUITECTURA.md).
  {
    files: ["src/frontend/**"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/backend/*", "!@/backend/acciones"],
              allowTypeImports: true,
              message:
                "El frontend solo llama al backend por medio de @/backend/acciones/*. Los datos le llegan como props desde src/app.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/backend/**", "src/compartido/**"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        { patterns: [{ group: ["@/frontend/*", "@/app/*"], message: "El backend no depende del frontend." }] },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
