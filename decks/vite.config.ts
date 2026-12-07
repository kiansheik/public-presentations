import { defineConfig } from 'vite'

// School machines may lag current browser releases. Keep emitted syntax and
// CSS within this baseline; browser-matrix checks cover the actual output.
export default defineConfig({
  build: {
    target: ['chrome109', 'edge109', 'firefox115', 'safari16'],
    cssTarget: ['chrome109', 'edge109', 'firefox115', 'safari16'],
  },
})
