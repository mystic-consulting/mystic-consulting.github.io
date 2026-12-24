import { Component } from '@angular/core';

/** The Mystic Apps logo, redrawn as SVG so it stays sharp and uses the site's Montserrat. */
@Component({
  selector: 'app-apps-badge',
  template: `
    <svg viewBox="44 54 412 412" role="img" aria-label="Mystic Apps, Mystic Consulting LLC">
      <circle cx="250" cy="260" r="194" fill="#fff" stroke="#fe7171" stroke-width="12" />
      <path
        fill="#999"
        d="M213 197a24 24 0 0 1 0-48 36 36 0 0 1 72-8 28 28 0 0 1-2 56z"
      />
      <g text-anchor="middle" font-family="Montserrat Variable, sans-serif">
        <g font-size="46" font-weight="700" letter-spacing="3">
          <text x="252" y="259">MYSTIC</text>
          <text x="252" y="312">APPS</text>
        </g>
        <text x="251" y="362" font-size="15.5" font-weight="500" letter-spacing="1" fill="#6b6b6b">
          MYSTIC CONSULTING LLC
        </text>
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
export class AppsBadge {}
