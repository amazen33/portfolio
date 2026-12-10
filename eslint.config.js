import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import ts from '@typescript-eslint/parser';

export default [
  { ignores:['dist/**','.astro/**','.claude/**','diagram-edits/**','node_modules/**'] },
  ...astro.configs['flat/recommended'],
  { files:['**/*.astro'], languageOptions:{parserOptions:{parser:ts}} },
  { files:['**/*.astro/*.js'], languageOptions:{parser:ts} },
  { files:['**/*.ts'], languageOptions:{parser:ts}, rules:{...js.configs.recommended.rules,'no-undef':'off','no-unused-vars':'off'} },
  { files:['src/**/*.js'], ...js.configs.recommended, languageOptions:{globals:{document:'readonly',localStorage:'readonly',Element:'readonly',Event:'readonly'}} },
];
