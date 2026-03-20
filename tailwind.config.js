export default {
    content: [
        "./index.html",
        "./out.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#00519A',
                secondary: '#1A1814',
                accent: '#82C02C',
                gold: '#D4AF37'
            },
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
                cairo: ['Cairo', 'sans-serif']
            }
        },
    },
    plugins: [],
}
