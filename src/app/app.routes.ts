
import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { NosotrosComponent } from './nosotros/nosotros';
import { ServiciosComponent } from './servicios/servicios';
import { ContactoComponent } from './contacto/contacto';

export const routes: Routes = [
	{ path: '', component: InicioComponent },
	{ path: 'nosotros', component: NosotrosComponent },
	{ path: 'servicios', component: ServiciosComponent },
	{ path: 'contacto', component: ContactoComponent }
];
