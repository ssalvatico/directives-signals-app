import { Component } from '@angular/core';

@Component({
  selector: 'app-signals-layout',
  standalone: false,
  template: `
  <div class="row mt-2">
    <div class="col-2">
      Menu
    </div>

    <div class="col-10">
      signals-layout works!
      <router-outlet></router-outlet>
    </div>
  </div>
  `,
  styles: `
  :host{
    display: block;
  }
  `,
})
export class SignalsLayout {}
