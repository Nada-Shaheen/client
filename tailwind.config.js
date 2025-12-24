/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui"
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        skyblue_right:'#daedfc',
        skyblue_left:'#dcf2ff',
        main_brown:'#8F634D',
        bure_orange:'#FF6B00',
        text_white:'#D8D0C0',
        bage:'#FEFBF6',
        deep_red:'#BF4A40',
        grad_brown:'#C1A890',
        dark_brown:'#5A2F15',
        clients_brown:'#816D5A',
        green:'#028A0F',
        new:'#EFEFEF',
      },
      boxShadow: {
        'right-bottom': '10px 10px 15px #5A2F15',
        'right-bottom-gary': '10px 10px 15px rgba(0, 0, 0, 0.1)',
      },
      backgroundImage: {
        'engineering': `url('./src/assets/images/work/engineering/cover1.webp') `,
        'programming': `url('./src/assets/images/work/programming/cover1.webp') `,
        'media': `url('./src/assets/images/work/ads/cover.webp') `,
      },
    },
  },
  plugins: [
    daisyui,
  ],
}
