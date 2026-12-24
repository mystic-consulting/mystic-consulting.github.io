import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  template: `
    <section class="container section">
      <h1>That page isn&rsquo;t here</h1>
      <p class="lead">The link may be old or mistyped.</p>
      <a class="btn btn-primary btn-lg" routerLink="/">Go to the home page</a>
    </section>
  `,
})
export class NotFound {}
