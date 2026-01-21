/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./lain.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2563eb", // contoh: biru
            },
        },
    },
    plugins: [],
}
