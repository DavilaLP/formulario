
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'departamento',
    loadChildren: () => import('./departamento/departamento.module').then(m => m.DepartamentoModule)
  },
  {
    path: 'empleado',
    loadChildren: () => import('./empleado/empleado.module').then(m => m.EmpleadoModule)
  },
  {
    path: 'acerca-de',
    loadChildren: () => import('./acerca-de/acerca-de.module').then(m => m.AcercaDeModule)
  },
  {
    path: '',
    redirectTo: 'empleado/list',
    pathMatch: 'full'
  }
];
