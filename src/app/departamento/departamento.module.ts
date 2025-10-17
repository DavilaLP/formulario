import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartamentoFormComponent } from './departamento-form/departamento-form.component';
import { DepartamentoListComponent } from './departamento-list/departamento-list.component';
import { SharedModule } from '../shared/shared.module';

const routes: Routes = [
  { path: 'form', component: DepartamentoFormComponent },
  { path: 'list', component: DepartamentoListComponent },
  { path: '', redirectTo: 'list', pathMatch: 'full' }
];

@NgModule({
  declarations: [
    DepartamentoFormComponent,
    DepartamentoListComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class DepartamentoModule { }