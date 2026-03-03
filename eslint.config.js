import stylistic from '@stylistic/eslint-plugin'

import testingLibrary from 'eslint-plugin-testing-library'

import jestDom from 'eslint-plugin-jest-dom'

import vitest from 'eslint-plugin-vitest'

export default [
  // Стилистические правила
  {
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/indent': ['error', 2],
      '@stylistic/comma-spacing': ['error', { before: false, after: true }],
      '@stylistic/no-multi-spaces': 'error',
      '@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
    },
  },

  // Глобальные правила проекта
  {
    rules: {
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'import', next: '*' },
      ],
    },
  },

  // Настройки для тестов
  {
    files: [
      '**/__tests__/**/*.[jt]s?(x)',
      '**/?(*.)+(spec|test).[jt]s?(x)',
    ],
    plugins: {
      'testing-library': testingLibrary,
      'jest-dom': jestDom,
      'vitest': vitest,
    },
    languageOptions: {
      globals: {
        ...vitest.environments.env.globals,
      },
    },
    rules: {
      ...vitest.configs.recommended.rules,
      ...testingLibrary.configs['flat/dom'].rules,
      ...jestDom.configs['flat/recommended'].rules,
    },
    settings: {
      'testing-library': {
        version: 'detect',
      },
    },
  },
]
