import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      indent: "off",
      "react/jsx-indent": "off",
      "react/jsx-indent-props": "off",
      "no-use-before-define": "off",
      "@next/next/no-img-element": "off",
      "jsx-a11y/no-static-element-interactions": "off",
      "react/jsx-props-no-spreading": "off",
      "no-static-element-interactions": "off",
      "arrow-body-style": "off",
      "no-shadow": "off",
      "react/require-default-props": "off",
      "@next/next/no-html-link-for-pages": "off",
      "no-nested-ternary": "off",
      "unique-id-prop/unique-id-prop": "warn",
      "react-hooks/exhaustive-deps": "off",
      "react/no-unused-prop-types": "off",
      semi: ["error", "never"],
      "no-param-reassign": [
        2,
        {
          props: false,
        },
      ],
      // "@typescript-eslint/no-use-before-define": [
      //   "error"
      // ],
      // "@typescript-eslint/no-shadow": [
      //   "error"
      // ],
      "no-console": "warn",
      "linebreak-style": "off",
      "jsx-a11y/click-events-have-key-events": "off",
      "jsx-a11y/label-has-associated-control": "off",
      "react/jsx-no-useless-fragment": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-no-constructed-context-values": "off",
      "max-len": "off",
      "no-unused-vars": "off",
      "import/prefer-default-export": "off",
      "import/no-cycle": "off",
      "import/extensions": [
        "error",
        "ignorePackages",
        {
          js: "never",
          jsx: "never",
          ts: "never",
          tsx: "never",
        },
      ],
      "react/jsx-filename-extension": [
        "warn",
        {
          extensions: [".tsx"],
        },
      ],
      "react/no-danger": "off",
      "react/no-array-index-key": "off",
    },
  },
])
