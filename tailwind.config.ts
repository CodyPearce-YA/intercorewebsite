module.exports = {
  content: [
    // your content paths
  ],
  theme: {
    extend: {
      colors: {
        // CSS variables for your custom colors
        'custom-blue-200': 'var(--custom-blue-200)',
        'custom-blue-400': 'var(--custom-blue-400)', 
        'custom-blue-600': 'var(--custom-blue-600)',
        'custom-blue-800': 'var(--custom-blue-800)',
        'custom-gray-200': 'var(--custom-gray-200)',
        'custom-gray-400': 'var(--custom-gray-400)',
        'custom-gray-600': 'var(--custom-gray-600)',
        'custom-gray-800': 'var(--custom-gray-800)',
        // Semantic tokens
        'background': 'var(--background)',
        'foreground': 'var(--foreground)',
        'muted': 'var(--muted)',
        'border': 'var(--border)',
        'primary': 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        'secondary': 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        'accent': 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        'success': 'var(--success)',
        'warning': 'var(--warning)',
        'danger': 'var(--danger)',
      }
    }
  },
  plugins: []
}