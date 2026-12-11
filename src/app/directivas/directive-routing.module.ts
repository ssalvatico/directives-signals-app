import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DirectivePageComponent } from './pages/directive-page/directive-page.component';
import { DirectiveLayout } from './layout/directive-layout';

const routes: Routes = [
  {
    path: '',
    component: DirectiveLayout,
    children: [
      { path: 'directives', component: DirectivePageComponent },
      { path: '**', redirectTo: 'directives' },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DirectiveRoutingModule {}
