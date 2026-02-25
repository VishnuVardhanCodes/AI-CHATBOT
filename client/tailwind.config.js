/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1e40af",
                secondary: "#7c3aed",
                accent: "#f472b6",
            },
            backgroundImage: {
                'gradient-academic': 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
            }
        },
    },
    plugins: [],
}
