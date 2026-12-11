import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

interface Menu {
  directives: MenuItem[],
  signals: MenuItem[],
};

interface MenuItem {
  title:string,
  route:string,
  icon:string,
}

@Component({
  selector: 'side-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styles: `
  :host{
    display: block;
  }
  li{
    cursor: pointer;
  }
  li.active{
    cursor: default;
  }
  `,
  templateUrl: './side-menu.component.html',
})
export class SideMenuComponent {
  private _menu = signal<Menu>({
    directives: [
      {
        title: 'Directivas',
        route: 'directives',
        icon: 'bi bi-code-slash'
      }
    ],
    signals: [
      {
        title: 'Contador',
        route: 'counter',
        icon: 'bi bi-plus'
      },
      {
        title: 'Mutaciones',
        route: 'properties',
        icon: 'bi bi-arrow-left-right'
      },
      {
        title: 'Información',
        route: 'userInfo',
        icon: 'bi bi-person'
      },  
    ]
  });
  public menu = this._menu.asReadonly()();

  public menuKeys = computed(() => Object.keys(this.menu))() as (keyof Menu)[];

}
