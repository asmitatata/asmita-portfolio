module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#312e81', // deep indigo
          light: '#4f46e5',
          dark: '#1e1b4b',
        },
        accent: '#facc15', // warm yellow
      },
    },
  },
  plugins: [],
};
