
// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: {
//           50: '#fef2f2',
//           100: '#fee2e2',
//           500: '#ef4444',
//           600: '#dc2626',
//           700: '#b91c1c',
//         },
//         secondary: {
//           500: '#6b7280',
//           600: '#4b5563',
//         }
//       },
//       fontFamily: {
//         'sans': ['Inter', 'system-ui', 'sans-serif'],
//         'display': ['Playfair Display', 'serif'],
//       },
//     },
//   },
//   plugins: [],
// }



/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}