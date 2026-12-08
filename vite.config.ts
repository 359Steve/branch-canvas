import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	plugins: [vue()],
	build: {
		lib: {
			entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
			name: 'BranchCanvas',
			formats: ['es', 'cjs'],
			fileName: (format) => (format === 'es' ? 'branch-canvas.js' : 'branch-canvas.cjs'),
		},
		rollupOptions: {
			external: ['vue', '@vueuse/core'],
			output: {
				exports: 'named',
				globals: {
					vue: 'Vue',
					'@vueuse/core': 'VueUse',
				},
			},
		},
	},
});
