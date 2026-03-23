import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'insFormat'
})
export class InsFormatPipe implements PipeTransform {
  transform(value: string | undefined): string {
    if (!value) return '';
    // Expected format: 1 22 01 75 001 001 22
    // We assume the input is a 15-digit string
    const match = value.match(/^(\d{1})(\d{2})(\d{2})(\d{2})(\d{3})(\d{3})(\d{2})$/);
    if (match) {
      return `${match[1]} ${match[2]} ${match[3]} ${match[4]} ${match[5]} ${match[6]} ${match[7]}`;
    }
    return value;
  }
}
