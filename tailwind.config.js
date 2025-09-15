// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    // Agar aapki Tailwind classes kisi aur folder mein bhi hain (masalan 'src'), to usko bhi yahan add kar dein:
    // "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Yahan aap koi custom font add kar sakti hain
        // Misal ke taur par, agar aap Google Fonts se 'Inter' use kar rahi hain:
        // sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // Humne _app.js mein 'bg-gray-950' use kiya tha, uski definition yahan hai
        'gray-950': '#0C0D12', 
      },
      animation: {
        // Yeh hamari custom 'gradient-text' animation ko Tailwind ke utility class ke taur par define karta hai
        'gradient-text': 'gradient-text 3s ease infinite',
      },
      keyframes: {
        // Yeh 'gradient-text' animation ke actual CSS keyframes hain
        'gradient-text': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        }
      },
      boxShadow: {
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
        '4xl': '0 45px 80px -20px rgba(0, 0, 0, 0.4)',
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
     require('@tailwindcss/line-clamp'),
  ],
},
}
