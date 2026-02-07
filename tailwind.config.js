/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#2563EB",   // blue
        accent: "#4F46E5",  // indigo
        dark: "#020617",    // near-black/navy
        light: "#F8FAFC",   // light gray
      },
      
      
    },
  },
  plugins: [],
};
