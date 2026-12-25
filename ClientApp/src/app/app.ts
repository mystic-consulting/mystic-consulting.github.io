import { Component, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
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
  private readonly menuButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly document = inject(DOCUMENT);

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

        // Take keyboard and screen reader users to where the link led: the
        // linked section, or the new page's heading. The first load is left alone.
        const [path, fragment] = event.urlAfterRedirects.split('#');
        if (currentPath !== undefined) {
          if (fragment) {
            this.focus(this.document.getElementById(fragment));
          } else if (currentPath !== path) {
            this.focus(this.main().nativeElement.querySelector('h1'));
          }
        }
        currentPath = path;
      });
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.focus(this.main().nativeElement);
    this.main().nativeElement.scrollIntoView();
  }

  protected closeMenu(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      this.menuButton().nativeElement.focus();
    }
  }

  private focus(element: HTMLElement | null): void {
    if (element) {
      element.tabIndex = -1;
      element.focus({ preventScroll: true });
    }
  }
}
