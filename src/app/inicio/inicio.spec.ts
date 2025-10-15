import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class InicioComponent {
  titulo = 'Bienvenido a mi sitio web';
  subtitulo = 'Construido con Angular';

  mostrarAlerta() {
    alert('¡Hola desde el componente Inicio!');
  }
}