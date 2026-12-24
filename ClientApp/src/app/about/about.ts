import { Component } from '@angular/core';
import { AppsBadge } from '../ui/apps-badge';
import { StackArt } from './stack-art';

@Component({
  imports: [AppsBadge, StackArt],
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
