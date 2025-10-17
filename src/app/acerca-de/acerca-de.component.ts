import { Component } from '@angular/core';

@Component({
  selector: 'app-acerca-de',
  standalone: false,
  template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header">
          <h2>Información Personal</h2>
        </div>
        <div class="card-body">
          <p><strong>Nombre y Apellidos:</strong> [Tu nombre y apellidos]</p>
          <p><strong>Código:</strong> [Tu código]</p>
          <p><strong>Sección:</strong> [Tu sección]</p>
          <p><strong>Turno:</strong> [Tu turno]</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: auto;
    }
    .card {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .card-header {
      background-color: #f8f9fa;
    }
    strong {
      color: #495057;
    }
  `]
})
export class AcercaDeComponent {}