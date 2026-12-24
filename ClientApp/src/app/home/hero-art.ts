import { Component } from '@angular/core';

/** The logo's three rings, with a browser, a code window and a phone sitting in them. */
@Component({
  selector: 'app-hero-art',
  template: `
    <svg viewBox="0 0 640 600" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g class="rings" stroke-width="11">
        <circle cx="265" cy="245" r="220" pathLength="1" stroke="#39c3ef" />
        <circle cx="320" cy="300" r="220" pathLength="1" stroke="#a7e66e" />
        <circle cx="375" cy="355" r="220" pathLength="1" stroke="#fe7171" />
      </g>

      <!-- browser -->
      <g stroke="#000" stroke-width="6">
        <rect x="84" y="118" width="330" height="216" rx="16" fill="#fff" />
        <path d="M84 160h330" />
      </g>
      <circle cx="110" cy="139" r="6.5" fill="#39c3ef" />
      <circle cx="132" cy="139" r="6.5" fill="#a7e66e" />
      <circle cx="154" cy="139" r="6.5" fill="#fe7171" />
      <rect x="180" y="131" width="208" height="16" rx="8" fill="#ececec" />
      <rect x="106" y="182" width="128" height="86" rx="8" fill="#39c3ef" />
      <g stroke="#000" stroke-width="7"><path d="M256 190h130M256 212h92" /></g>
      <g stroke="#999" stroke-width="5"><path d="M256 236h130" /></g>

      <!-- code window -->
      <rect x="182" y="258" width="300" height="188" rx="16" fill="#000" stroke="#fff" stroke-width="8" />
      <path class="code" d="M252 304l-34 34 34 34M302 290l-26 96M326 304l34 34-34 34" stroke="#fff" stroke-width="11" />
      <g stroke-width="8">
        <path d="M218 416h44" stroke="#39c3ef" />
        <path d="M282 416h70" stroke="#a7e66e" />
      </g>

      <!-- phone -->
      <rect x="392" y="222" width="152" height="292" rx="30" fill="#fff" stroke="#000" stroke-width="7" />
      <path d="M446 244h44" stroke="#000" stroke-width="11" />
      <path
        fill="#999"
        d="M441 336a18 18 0 0 1 0-36 27 27 0 0 1 54-6 21 21 0 0 1-2 42z"
      />
      <g stroke="#000" stroke-width="6"><path d="M446 372h70M446 408h54" /></g>
      <circle cx="424" cy="372" r="8" fill="#39c3ef" />
      <circle cx="424" cy="408" r="8" fill="#a7e66e" />
      <rect x="414" y="446" width="108" height="26" rx="13" fill="#fe7171" />
      <path d="M448 496h40" stroke="#000" stroke-width="5" />
    </svg>
  `,
  styles: `
    :host,
    svg {
      display: block;
    }

    svg {
      width: 100%;
      height: auto;
    }

    @media (prefers-reduced-motion: no-preference) {
      .rings circle {
        stroke-dasharray: 1;
        animation: draw 1.1s cubic-bezier(0.6, 0, 0.2, 1) backwards;
        transform-box: fill-box;
        transform-origin: center;
        rotate: -90deg;
      }

      .rings circle:nth-child(2) {
        animation-delay: 0.12s;
      }

      .rings circle:nth-child(3) {
        animation-delay: 0.24s;
      }
    }

    @keyframes draw {
      from {
        stroke-dashoffset: 1;
      }
    }
  `,
})
export class HeroArt {}
