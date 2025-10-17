import { Component } from '@angular/core';

interface Empleado {
  codigo: string;
  nombre: string;
  apellidos: string;
  email: string;
  celular: string;
  direccion: string;
  salarioBase: number;
}

@Component({
  selector: 'app-empleado-list',
  templateUrl: './empleado-list.component.html',
  styleUrls: ['./empleado-list.component.css']
})
export class EmpleadoListComponent {
  empleados: Empleado[] = [
    {
      codigo: '001',
      nombre: 'Juan',
      apellidos: 'Pérez García',
      email: 'juan@email.com',
      celular: '999888777',
      direccion: 'Av. Principal 123',
      salarioBase: 3000
    },
    {
      codigo: '002',
      nombre: 'María',
      apellidos: 'López Torres',
      email: 'maria@email.com',
      celular: '998877665',
      direccion: 'Jr. Los Pinos 456',
      salarioBase: 3500
    }
  ];

  searchText: string = '';
}