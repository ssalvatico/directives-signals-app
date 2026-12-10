import { Component } from '@angular/core';

@Component({
  selector: 'app-signals-layout',
  standalone: false,
  template: `
  <div class="container-fluid">
    <div class="row mt-2">

      <aside class="col-auto">
        <h3>Menú</h3>
        <hr>
        <nav>
          <signals-side-menu />
        </nav>
      </aside>

      <main class="col">
        signals-layout works!
        <router-outlet></router-outlet>
      </main>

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
