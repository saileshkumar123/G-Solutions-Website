import { copyFileSync } from 'node:fs';

// GitHub Pages has no SPA rewrite rule. Serving index.html as 404.html lets
// client-side routes such as /G-Solutions-Website/about load on refresh.
copyFileSync('dist/index.html', 'dist/404.html');
