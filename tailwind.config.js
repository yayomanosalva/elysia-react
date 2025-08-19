// tailwind.config.js
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./node_modules/react/**/*.{js,jsx,ts,tsx}" // Importante para React 19
    ],
    theme: {
        extend: {},
        },
    plugins: [],
    corePlugins: { preflight: false } // Mejor compatibilidad SSR
}