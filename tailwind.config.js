/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.vue'],
  theme: {
    colors: {
      white: '#ffffff',
      black: '#000000',
      primary: {
        DEFAULT: '#463add',
        foreground: '#fcfdff'
      },
      accent: '#ff00fb',
      background: '#fcfdff',
      sidebar: '#eef1ff',
      ink: '#1e1f24',
      muted: '#81828c',
      icon: '#62636b',
      border: {
        subtle: '#f0f0f3',
        DEFAULT: '#e7e8ec',
        strong: '#e0e1e6'
      },
      badge: {
        DEFAULT: '#f9f9fb',
        border: '#cdced6'
      }
    },
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        public: ['"Public Sans"', 'sans-serif']
      },
      fontSize: {
        logo: '40px',
        'logo-sm': '32px'
      },
      spacing: {
        '2.25': '9px',
        '3.75': '15px',
        '7.5': '30px'
      },
      width: {
        sidebar: '318px',
        card: '321px'
      },
      height: {
        card: '170px'
      }
    }
  },
  plugins: []
}
