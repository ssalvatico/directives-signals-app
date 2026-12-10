import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SignalsRoutingModule } from './signals-routing.module';
import { SignalsLayout } from './layout/signals-layout/signals-layout';

@NgModule({
  declarations: [SignalsLayout],
  imports: [CommonModule, SignalsRoutingModule],
})
export class SignalsModule {}
