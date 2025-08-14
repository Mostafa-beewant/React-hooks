module.exports = {
  extends: [
    'react-app',
    'react-app/jest'
  ],
  rules: {
    // Règles personnalisées pour ce projet
    'react-hooks/exhaustive-deps': 'warn',
    'no-unused-vars': 'warn',
    'prefer-const': 'warn',
    'no-console': 'off', // Permettre console.log pour le développement
  },
  env: {
    browser: true,
    es6: true,
    node: true
  },
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true
    }
  }
};
