import { Component } from '@angular/core';
import { HeaderComponent } from './header';
import { BodyComponent } from './body';
import { FooterComponent } from './footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent,BodyComponent,FooterComponent],
  template: `
    <app-header></app-header>
    <app-body></app-body>
    <app-footer></app-footer>
  `
})
export class App {}
