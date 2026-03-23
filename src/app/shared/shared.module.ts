import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientCardComponent } from './components/patient-card/patient-card.component';
import { InsFormatPipe } from './pipes/ins-format.pipe';
import { SensitiveDataDirective } from './directives/sensitive-data.directive';



@NgModule({
  declarations: [
    PatientCardComponent,
    InsFormatPipe,
    SensitiveDataDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [
    PatientCardComponent,
    InsFormatPipe,
    SensitiveDataDirective
  ]
})
export class SharedModule { }
