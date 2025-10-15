import { Component } from '@angular/core';
@Component({
  selector: 'app-nosotros',
  standalone: true,
  templateUrl: './nosotros.html',
  styleUrls: ['./nosotros.css']
})
export class NosotrosComponent {
  titulo = 'Sobre Nosotros';
  descripcion = 'Somos un equipo apasionado por el desarrollo web con Angular.';
}