import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SignalsRoutingModule } from './signals-routing.module';
import { SignalsLayout } from './layout/signals-layout/signals-layout';
import { SideMenuComponent } from '../shared/components/side-menu/side-menu.component';
import { PropertiesPageComponent } from './pages/properties-page/properties-page.component';

@NgModule({
  declarations: [SignalsLayout, PropertiesPageComponent],
  imports: [
    CommonModule,
    SignalsRoutingModule,
    
    
    SideMenuComponent,
  ],
})
export class SignalsModule {}
