import { Component } from '@angular/core';

/** Website, desktop and iPhone apps all connecting to one .NET backend. */
@Component({
  selector: 'app-stack-art',
  template: `
    <svg
      viewBox="0 0 600 540"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
      role="img"
      aria-label="Diagram: a website, a desktop app and an iPhone app each connect to one shared .NET backend."
    >
      <g stroke="#000" stroke-width="5">
        <path d="M100 190v44q0 40 60 60l64 24M300 190v84M500 190v44q0 40-60 60l-64 24" />
      </g>

      <g fill="#fff" stroke-width="9">
        <circle cx="100" cy="100" r="88" stroke="#39c3ef" />
        <circle cx="300" cy="100" r="88" stroke="#a7e66e" />
        <circle cx="500" cy="100" r="88" stroke="#fe7171" />
      </g>

      <g stroke="#000" stroke-width="5">
        <rect x="62" y="46" width="76" height="54" rx="7" />
        <path d="M62 62h76" />
        <rect x="260" y="46" width="80" height="48" rx="7" />
        <path d="M300 94v12M280 106h40" />
        <rect x="482" y="38" width="36" height="68" rx="9" />
        <path d="M495 48h10" />
      </g>

      <circle cx="300" cy="400" r="124" fill="#000" />
      <g stroke="#fff" stroke-width="6">
        <path d="M262 330v36c0 9 17 16 38 16s38-7 38-16v-36" />
        <path d="M262 348c0 9 17 16 38 16s38-7 38-16" />
        <ellipse cx="300" cy="330" rx="38" ry="15" />
      </g>

      <g text-anchor="middle" font-family="Montserrat Variable, sans-serif" font-weight="700" fill="#000">
        <g font-size="25">
          <text x="100" y="142">Website</text>
          <text x="300" y="142">Desktop</text>
          <text x="500" y="142">iPhone</text>
        </g>
        <text x="300" y="432" font-size="32" fill="#fff">.NET</text>
        <text x="300" y="466" font-size="25" fill="#fff">backend</text>
      </g>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
  `,
})
export class StackArt {}
