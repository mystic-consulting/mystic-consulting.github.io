import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { site } from './site';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly site = site;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    const router = inject(Router);
    const meta = inject(Meta);
    let currentPath: string | undefined;

    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.menuOpen.set(false);

        const description = router.routerState.snapshot.root.firstChild?.data['description'];
        if (description) {
          meta.updateTag({ name: 'description', content: description });
        }

        // Moving to another page puts keyboard and screen reader users at its
        // start. The first load and in-page links keep the browser's behaviour.
        const path = event.urlAfterRedirects.split(/[?#]/)[0];
        if (currentPath !== undefined && currentPath !== path) {
          this.focusMain();
        }
        currentPath = path;
      });
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.focusMain();
    this.main().nativeElement.scrollIntoView();
  }

  private focusMain(): void {
    this.main().nativeElement.focus({ preventScroll: true });
  }
}
