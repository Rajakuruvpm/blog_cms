import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Page } from './services/page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  providers: [Page]
})
export class App {}