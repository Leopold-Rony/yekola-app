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
          ink: "#350C0C", // brun très foncé (texte du bouton Login)
          peach: "#FCD9A9", // étiquettes des numéros dans le catalogue
        },
      },
      boxShadow: {
        // Ombre décalée rouge du cadre sélecteur (maquette catalogue)
        selector: "6px 6px 0 0 rgba(190, 21, 15, 0.35)",
        // Ombre "autocollant" pour cartes et boutons
        sticker: "0 4px 0 0 rgba(0, 0, 0, 0.85)",
      },
      borderRadius: {
        card: "2rem", // coins très arrondis des vignettes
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
