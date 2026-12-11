import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DirectiveRoutingModule } from './directive-routing.module';
import { DirectivePageComponent } from './pages/directive-page/directive-page.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { DirectiveLayout } from './layout/directive-layout';
import { SideMenuComponent } from '../shared/components/side-menu/side-menu.component';

@NgModule({
  declarations: [DirectivePageComponent, DirectiveLayout],
  imports: [
    CommonModule,
    DirectiveRoutingModule,
    ReactiveFormsModule,
    SharedModule,

    SideMenuComponent,
  ],
})
export class DirectiveModule {}
