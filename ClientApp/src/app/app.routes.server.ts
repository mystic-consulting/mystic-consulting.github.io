import { RenderMode, ServerRoute } from '@angular/ssr';

// Real pages are written out as static HTML at build time. Anything else
// falls through to the client-rendered shell, which becomes 404.html.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
