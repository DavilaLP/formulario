import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateNice', standalone: true })
export class DateNicePipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    if (!value) return '';
    const d = new Date(value);
    return d.toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}
