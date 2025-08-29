module.exports = {
  // Ensure JSX is transformed and modern JS is compiled
  presets: [
    // You can configure preset-env targets if needed
    ['@babel/preset-env', { targets: { browsers: ['last 2 versions', 'IE 11'] } }],
    '@babel/preset-react'
  ]
};

// After creating this file, run in your project root to install the preset if not present:
// npm install --save-dev @babel/core @babel/preset-env @babel/preset-react babel-loader
// or with yarn:
// yarn add -D @babel/core @babel/preset-env @babel/preset-react babel