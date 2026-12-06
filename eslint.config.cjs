'use strict'

const markdown = require('@eslint/markdown').default
const globals = require('globals')

module.exports = [
  { ignores: ['.nyc_output/**', 'coverage/**', 'node_modules/**', 'eslint.config.cjs'] },
  {
    files: ['**/*.js'],
    languageOptions: { ecmaVersion: 5, sourceType: 'script' },
    rules: {
      'eol-last': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'no-mixed-spaces-and-tabs': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
      'no-trailing-spaces': 'error',
      'one-var': ['error', { initialized: 'never' }]
    }
  },
  { files: ['test/**/*.js'], languageOptions: { globals: globals.mocha } },
  { files: ['**/*.md'], processor: markdown.processors.markdown }
]
