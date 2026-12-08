import { defineConfig } from 'rolldown';
import civetRolldownPlugin from '@danielx/civet/rolldown'

// export default
defineConfig({
  input: 'src',
  output: {
    file: 'out/index.js',
    minify: !true,
  },
  resolve: {
    extensions: ['.js', '.civet'],
  },
  plugins: [
    civetRolldownPlugin({})
  ]
})
