import { Component } from '@angular/core';

interface Departamento {
  codigo: string;
  nombre: string;
  ubicacion: string;
  presupuesto: number;
}

@Component({
  selector: 'app-departamento-list',
  templateUrl: './departamento-list.component.html',
  styleUrls: ['./departamento-list.component.css']
})
export class DepartamentoListComponent {
  departamentos: Departamento[] = [
    {
      codigo: '001',
      nombre: 'Recursos Humanos',
      ubicacion: 'Piso 1',
      presupuesto: 50000
    },
    {
      codigo: '002',
      nombre: 'Contabilidad',
      ubicacion: 'Piso 2',
      presupuesto: 45000
    }
  ];

  searchText: string = '';
}