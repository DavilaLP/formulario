import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'phoneFormat', standalone: true })
export class PhoneFormatPipe implements PipeTransform {
  transform(value: string | number | null | undefined): string {
    if (!value) return '';
    const s = String(value).replace(/\D/g, '');
    if (s.length === 9) return `${s.substr(0,3)} ${s.substr(3,3)} ${s.substr(6,3)}`;
    return s;
  }
}
