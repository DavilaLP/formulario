import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'solPeru',
  standalone: true
})
export class SolPeruPipe implements PipeTransform {
  transform(value: number | string | null | undefined, digits: string = '1.2-2'): string {
    const n = Number(value) || 0;
    return n.toLocaleString('es-PE', { style: 'currency', currency: 'PEN' });
  }
}
