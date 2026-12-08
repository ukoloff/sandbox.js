import { defineConfig } from 'rolldown';
import civetRolldownPlugin from '@danielx/civet/rolldown'

export default defineConfig({
  input: 'src/index.civet',
  output: {
    file: 'out/bundle.js',
    minify: !true,
  },
  plugins: [
    civetRolldownPlugin({})
  ]
})
