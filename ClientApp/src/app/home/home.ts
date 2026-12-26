import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../site';
import { AppsBadge } from '../ui/apps-badge';
import { HeroArt } from './hero-art';

@Component({
  imports: [AppsBadge, HeroArt, RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = site;

  protected readonly services = [
    {
      name: 'Web',
      image: 'images/web.svg',
      summary:
        'Websites and web applications with an Angular front end and a C#/.NET backend, from a company site to the internal tool your team opens every morning.',
      tech: ['Angular', 'C#', '.NET'],
    },
    {
      name: 'Software',
      image: 'images/software.svg',
      summary:
        'Desktop programs, APIs and the services behind them, written in C# and .NET. We can start something new or pick up a system you already run.',
      tech: ['C#', '.NET'],
    },
    {
      name: 'Mobile',
      image: 'images/mobile.svg',
      summary:
        'Apps designed first for iPhone and iPad, connected to the same .NET backend as your website when you need both.',
      tech: ['iOS', '.NET'],
    },
    {
      name: 'Accessibility',
      image: 'images/accessibility.svg',
      summary:
        'Websites that people with disabilities can use. Our certified staff can build accessibility into a new site, or update an existing site that falls short.',
      tech: ['WCAG 2.1', 'CPWA certified'],
    },
  ];
}
