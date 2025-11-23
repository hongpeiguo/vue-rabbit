/*eslint-env node*/
// eslint-disable-next-line no-undef
require('@rushstack/eslint-patch/modern-module-resolution')

// eslint-disable-next-line no-undef
module.exports = {
  root: true,
  'extends': [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/eslint-config-typescript'
  ],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  rules: {
    'vue/multi-word-component-names': 0, //不再强制要求组件命名
  },
}
