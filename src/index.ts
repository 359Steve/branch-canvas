import type { App, Plugin } from 'vue';
import BranchCanvas from './BranchCanvas.vue';

const BranchCanvasPlugin: Plugin = {
	install(app: App) {
		app.component('BranchCanvas', BranchCanvas);
	},
};

export { BranchCanvas, BranchCanvasPlugin };
export default BranchCanvasPlugin;
