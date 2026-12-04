/** @type {import('tailwindcss').Config} */
const _defaultTheme = require("tailwindcss/defaultTheme");
module.exports = {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue,mjs}"],
	darkMode: "class", // allows toggling dark mode manually
	theme: {
		extend: {
			fontFamily: {
				sans: ["Roboto", "sans-serif"],
				// sans: ["Roboto", "sans-serif", ...defaultTheme.fontFamily.sans],
				// sans: ["LXGWWenKai-Regular"],
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
