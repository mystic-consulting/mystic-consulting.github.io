// GitHub Pages serves 404.html for unknown URLs. Hand it the client-rendered
// shell so the Angular router can show the site's own "not found" page.
import { copyFileSync } from 'node:fs';

const dist = 'dist/mystic-consulting/browser';
copyFileSync(`${dist}/index.csr.html`, `${dist}/404.html`);
