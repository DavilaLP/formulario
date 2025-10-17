import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nombreCompleto'
})
export class NombreCompletoPipe implements PipeTransform {
  transform(nombre: string, apellidos: string): string {
    if (!nombre && !apellidos) return '';
    return `${nombre || ''} ${apellidos || ''}`.trim();
  }
}