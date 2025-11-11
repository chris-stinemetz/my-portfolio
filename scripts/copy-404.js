import { copyFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const buildDir = join(__dirname, '../build');

try {
    copyFileSync(join(buildDir, 'index.html'), join(buildDir, '404.html'));
    console.log('✓ Copied index.html to 404.html for GitHub Pages SPA routing');
} catch (error) {
    console.error('Error copying 404.html:', error);
    process.exit(1);
}
