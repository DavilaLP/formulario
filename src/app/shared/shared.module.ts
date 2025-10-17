import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MayusculasPipe } from '../pipes/mayusculas.pipe';

@NgModule({
  declarations: [
    MayusculasPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MayusculasPipe
  ]
})
export class SharedModule {}
