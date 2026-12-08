import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'src/',
  output: {
    file: 'out/bundle.js',
    minify: true,
  },
})
