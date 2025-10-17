import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empleado-form',
  templateUrl: './empleado-form.component.html',
  styleUrls: ['./empleado-form.component.css']
})
export class EmpleadoFormComponent {
  form: FormGroup;
  resultados = {
    bonificacion: 0,
    afp: 0,
    seguro: 0,
    total: 0
  };

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      codigo: ['', [Validators.required, Validators.pattern('[0-9]+')]],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellidos: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      celular: ['', [Validators.required, Validators.pattern('[0-9]{9}')]],
      direccion: ['', Validators.required],
      salarioBase: ['', [Validators.required, Validators.min(0)]]
    });

    // Escuchar cambios en el salario base para actualizar cálculos
    this.form.get('salarioBase')?.valueChanges.subscribe(valor => {
      this.calcularMontos(valor);
    });
  }

  calcularMontos(salarioBase: number) {
    this.resultados.bonificacion = salarioBase * 0.12; // 12% bonificación
    this.resultados.afp = salarioBase * 0.13; // 13% AFP
    this.resultados.seguro = salarioBase * 0.09; // 9% seguro social
    this.resultados.total = salarioBase + this.resultados.bonificacion - this.resultados.afp - this.resultados.seguro;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
      console.log('Resultados:', this.resultados);
      // Aquí iría la lógica para guardar el empleado
    }
  }
}