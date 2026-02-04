/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
 theme: {
  extend: {
    colors: {
      primary: "#6D4AFF",      // same purple as landing
      primaryDark: "#5B3EE6",
      softBg: "#F7F7FB",
    },
    boxShadow: {
      soft: "0 10px 30px rgba(0,0,0,0.08)",
    },
    borderRadius: {
      xl: "16px",
    },
  },
},

};
