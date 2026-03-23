import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { Patient } from '../../../core/models/patient.model';

@Component({
  selector: 'app-patient-card',
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.scss']
})
export class PatientCardComponent implements OnInit, OnDestroy {
  @Input() patient!: Patient;             
  @Input() showSensitiveData = false;      
  
  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<{ patient: Patient; motif: string }>();

  private destroy$ = new Subject<void>();

  get age(): number {
    if (!this.patient?.dateNaissance) return 0;
    const now = new Date();
    const birth = new Date(this.patient.dateNaissance);
    let age = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
        age--;
    }
    return age;
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onUrgenceClick(event: Event): void {
    event.stopPropagation(); 
    this.urgenceSignalee.emit({ 
      patient: this.patient, 
      motif: 'Urgence signalée depuis la fiche patient' 
    });
  }

  onCardClick(): void {
    this.patientSelected.emit(this.patient);
  }
}
