import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { generatedPostPaths } from "./src/generated/content-prerender.generated";

const prerenderPages = [
	"/",
	"/blog",
	"/thoughts",
	"/weeklogs",
	"/now",
	...generatedPostPaths.map((entry) => entry.path),
].map((path) => ({
	path,
	prerender: {
		enabled: true,
	},
}));

const config = defineConfig({
	plugins: [
		devtools(),
		tsconfigPaths({ projects: ["./tsconfig.json"] }),
		tailwindcss(),
		tanstackStart({
			prerender: {
				enabled: true,
				autoStaticPathsDiscovery: true,
			},
			pages: prerenderPages,
		}),
		viteReact({
			babel: {
				plugins: ["babel-plugin-react-compiler"],
			},
		}),
	],
});

export default config;
