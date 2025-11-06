import globals from "globals";
import pluginJs from "@eslint/js";
import prettier from "eslint-config-prettier";
import pluginPrettier from "eslint-plugin-prettier";

export default [
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { languageOptions: { globals: globals.nodeBuiltin } },
  pluginJs.configs.recommended,
  prettier,
  {
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      'prettier/prettier': 'error',
      'import/extensions': 'off',
      'import/no-unresolved': 'off',
      'no-unused-expressions': [
        'error',
        { allowShortCircuit: true, allowTernary: true },
      ],
      'linebreak-style': 'off',
      'implicit-arrow-linebreak': 'off',
      indent: 'off',
      'object-curly-newline': 'off',
      'operator-linebreak': 'off',
      'no-confusing-arrow': 'off',
      'function-paren-newline': 'off',
      'no-mixed-operators': 'off',
      'no-underscore-dangle': 'off',
      'no-plusplus': 'off',
      'no-param-reassign': 'off',
      'no-unused-vars': 'error',
      'import/prefer-default-export': 'off',
      'consistent-return': 'off',
      'padding-line-between-statements': [
        'error',
        { 'blankLine': 'always', 'prev': 'const', 'next': '*' },
        { 'blankLine': 'always', 'prev': 'let', 'next': '*' },
        { 'blankLine': 'always', 'prev': 'var', 'next': '*' },
        {
          'blankLine': 'any',
          'prev': ['const', 'let', 'var'],
          'next': ['const', 'let', 'var'],
        },
        { 'blankLine': 'always', 'prev': '*', 'next': 'return' },
        { 'blankLine': 'always', 'prev': '*', 'next': 'function' },
        { 'blankLine': 'always', 'prev': 'function', 'next': '*' },
      ],
      'one-var': ['error', 'never'],
      'prefer-arrow-callback': 'error',
      'arrow-body-style': ['error', 'as-needed'],
    },
  },
];
