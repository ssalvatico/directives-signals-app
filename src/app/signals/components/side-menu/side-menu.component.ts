import { Component, signal } from '@angular/core';

interface MenuItem {
  title:string,
  route:string,
  icon:string,
}

@Component({
  selector: 'signals-side-menu',
  standalone: false,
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
  
  private _menuItems = signal<MenuItem[]>([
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
  ]);
  public menuItems = this._menuItems.asReadonly()();

  // public menuItems:MenuItem[] = [
  // ];

}
