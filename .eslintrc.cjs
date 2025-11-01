/* eslint-env node */
// require("@rushstack/eslint-patch/modern-module-resolution");

// module.exports = {
//   root: true,
//   extends: [
//     "plugin:vue/vue3-essential",
//     "eslint:recommended",
//     "@vue/eslint-config-typescript",
//     "@vue/eslint-config-prettier",
//   ],
//   parserOptions: {
//     ecmaVersion: "latest",
//   },
//   rules: {
//     // 直接在这里配置 Prettier 规则，覆盖默认换行符校验
//     "prettier/prettier": ["error", { endOfLine: "auto" }],
//   },
// };

/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution');

module.exports = {
  root: true,
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/eslint-config-typescript',
    '@vue/eslint-config-prettier',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    parser: '@typescript-eslint/parser',
  },
  rules: {
    // 基础语法与错误预防
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      },
    ],
    'no-undef': 'off',
    eqeqeq: ['error', 'always'],
    'no-else-return': 'warn',
    'no-multiple-empty-lines': ['warn', { max: 1 }],
    'no-trailing-spaces': 'warn',
    'eol-last': ['warn', 'always'],

    // TypeScript 专属规则
    // '@typescript-eslint/explicit-function-return-type': [
    //   'warn',
    //   {
    //     allowExpressions: true,
    //     allowTypedFunctionExpressions: true,
    //   },
    // ],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-non-null-assertion': 'warn',
    '@typescript-eslint/consistent-type-imports': [
      'warn',
      {
        prefer: 'type-imports',
      },
    ],

    // Vue 框架规则
    'vue/script-setup-uses-vars': 'error',
    'vue/no-mutating-props': 'warn',
    'vue/no-unused-components': 'warn',
    'vue/attribute-hyphenation': ['warn', 'always'],
    'vue/html-self-closing': [
      'warn',
      {
        html: {
          void: 'always',
          normal: 'always',
          component: 'always',
        },
      },
    ],
    'vue/multi-word-component-names': [
      'warn',
      {
        ignores: ['Index', 'App'],
      },
    ],

    // Prettier 格式化规则
    'prettier/prettier': [
      'error',
      {
        printWidth: 100,
        tabWidth: 2,
        useTabs: false,
        singleQuote: true,
        semi: true,
        trailingComma: 'es5',
        bracketSpacing: true,
        arrowParens: 'always',
        endOfLine: 'auto',
        htmlWhitespaceSensitivity: 'ignore',
      },
    ],
  },
};
