import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Mystic Consulting LLC | Web, Software, Mobile',
    data: {
      description:
        'Mystic Consulting LLC builds accessible websites, software and iOS apps with Angular, C# and .NET.',
    },
  },
  {
    path: 'about',
    component: About,
    title: 'About | Mystic Consulting LLC',
    data: {
      description:
        'About Mystic Consulting LLC and Mystic Apps, our certified accessibility staff, and the technology we build with.',
    },
  },
  { path: '**', component: NotFound, title: 'Page not found | Mystic Consulting LLC' },
];
