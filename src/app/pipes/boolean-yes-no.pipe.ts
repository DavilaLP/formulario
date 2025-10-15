import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'yesNo', standalone: true })
export class BooleanYesNoPipe implements PipeTransform {
  transform(value: boolean | null | undefined, yes = 'Sí', no = 'No'): string {
    if (value === null || value === undefined) return '';
    return value ? yes : no;
  }
}
