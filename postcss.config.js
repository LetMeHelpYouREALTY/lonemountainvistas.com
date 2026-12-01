module.exports = {
  plugins: {
    tailwindcss: {},
    // Pinned so browser-data updates can't silently drop -webkit- prefixes
    // (backdrop-filter) that iOS Safari before 18 still needs.
    autoprefixer: {
      overrideBrowserslist: ['defaults', 'ios_saf >= 15.6'],
    },
  },
}
