import js from '@eslint/js';
import studio from '@sanity/eslint-config-studio';
import nextVitals from 'eslint-config-next/core-web-vitals';
import importPlugin from 'eslint-plugin-import';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';

export default [
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/.next/**',
      '**/build/**',
      '**/out/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        React: 'writable',
      },
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react,
      'simple-import-sort': simpleImportSort,
      import: importPlugin,
    },
    rules: {
      semi: ['error', 'always'],
      'import/no-anonymous-default-export': [
        'error',
        {
          allowArrowFunction: true,
        },
      ],
      'react/react-in-jsx-scope': 'off',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },
  ...nextVitals.map((config) => ({
    ...config,
    files: ['blog/**/*.{ts,tsx,js,jsx}', 'site/**/*.{ts,tsx,js,jsx}'],
    rules: {
      '@next/next/no-img-element': 'off',
    },
  })),
  ...studio.map((config) => ({
    ...config,
    files: ['sanity/studio/**/*.{ts,tsx,js,jsx}'],
  })),
  prettierRecommended,
  {
    rules: {
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          jsxSingleQuote: false,
        },
      ],
    },
  },
];
