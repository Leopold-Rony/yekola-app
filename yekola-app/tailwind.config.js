/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette de la DA Yekola (valeurs relevées sur yekola_da.pdf)
        yekola: {
          blue: "#1B6EA8",
          green: "#537310",
          cream: "#FAEDD2",
          yellow: "#FAB404",
          orange: "#E2760B",
          red: "#BE150F",
          bg: "#FAF2E3", // fond général des planches
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "sans-serif"], // titres
        script: ["var(--font-grand-hotel)", "cursive"], // couvertures
        body: ["var(--font-nunito)", "sans-serif"], // texte courant
      },
    },
  },
  plugins: [],
};
