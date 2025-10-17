import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'telefono'
})
export class TelefonoPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    // Remove any non-digit characters
    const numbers = value.replace(/\D/g, '');
    if (numbers.length !== 9) return value;
    
    return `${numbers.slice(0,3)}-${numbers.slice(3,6)}-${numbers.slice(6)}`;
  }
}