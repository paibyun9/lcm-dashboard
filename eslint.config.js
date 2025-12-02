import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";
import importPlugin from "eslint-plugin-import";
import globals from "globals";
import babelParser from "@babel/eslint-parser";

export default [
  {
    ignores: ["node_modules", "build", "dist"],
  },
  {
    files: ["**/*.js", "**/*.jsx"],
    languageOptions: {
      parser: babelParser,  // ✅ JSX 파서 지정
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: ["@babel/preset-react"], // ✅ JSX 지원
        },
      },
      globals: globals.browser,
    },
    plugins: {
      react: reactPlugin,
      import: importPlugin,
    },
    rules: {
      "no-unused-vars": "warn",
      "no-duplicate-imports": "error",
      "import/no-duplicates": "error",
      "react/react-in-jsx-scope": "off",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
];
