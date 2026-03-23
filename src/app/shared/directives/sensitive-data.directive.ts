import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appSensitiveData]'
})
export class SensitiveDataDirective implements OnChanges {
  @Input('appSensitiveData') isSensitive = true;

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    if (this.isSensitive) {
      this.el.nativeElement.style.filter = 'blur(4px)';
      this.el.nativeElement.style.userSelect = 'none';
    } else {
      this.el.nativeElement.style.filter = 'none';
      this.el.nativeElement.style.userSelect = 'auto';
    }
  }
}
