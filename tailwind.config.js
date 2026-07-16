/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}", "./index.html"], 
  theme: {
    extend: {
      backgroundImage: {
        'banner-bg': "url('src/images/banner-background.png')", // example custom background
      },
      colors: {
        foodpanda: '#d70f64', // custom brand pink
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/line-clamp'),
  ],
}
