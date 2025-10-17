import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'moneda'
})
export class MonedaPipe implements PipeTransform {
  transform(value: number, currency: string = 'S/.'): string {
    if (!value && value !== 0) return '';
    return `${currency} ${value.toFixed(2)}`;
  }
}