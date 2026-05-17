import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      // Treat all .js files as potential JSX too (covers react-native-chart-kit)
      include: /\.(jsx|js|tsx|ts)$/,
    })
  ],
  resolve: {
    alias: [
      // react-native → react-native-web (must be first)
      {
        find: /^react-native$/,
        replacement: path.resolve(__dirname, 'node_modules/react-native-web'),
      },
      // react-native/Libraries/Utilities/codegenNativeComponent → stub
      {
        find: /^react-native\/Libraries\/Utilities\/codegenNativeComponent$/,
        replacement: path.resolve(__dirname, 'src/web-stubs/codegenNativeComponent.js'),
      },
      // react-native-svg → react-native-svg-web
      {
        find: /^react-native-svg$/,
        replacement: path.resolve(__dirname, 'node_modules/react-native-svg-web'),
      },
      // lucide icons
      {
        find: /^lucide-react-native$/,
        replacement: path.resolve(__dirname, 'node_modules/lucide-react'),
      },
      // safe-area-context → stub
      {
        find: /^react-native-safe-area-context$/,
        replacement: path.resolve(__dirname, 'src/web-stubs/react-native-safe-area-context.js'),
      },
    ],
    extensions: ['.web.tsx', '.tsx', '.web.ts', '.ts', '.web.jsx', '.jsx', '.web.js', '.js']
  },
  server: {
    port: 5173,
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
});
