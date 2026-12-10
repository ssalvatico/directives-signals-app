import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SignalsRoutingModule } from './signals-routing.module';
import { SignalsLayout } from './layout/signals-layout/signals-layout';
import { SideMenuComponent } from './components/side-menu/side-menu.component';

@NgModule({
  declarations: [SignalsLayout, SideMenuComponent],
  imports: [CommonModule, SignalsRoutingModule],
})
export class SignalsModule {}
