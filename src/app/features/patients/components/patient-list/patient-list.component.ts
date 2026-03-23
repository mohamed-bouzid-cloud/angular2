import { Component, OnInit } from '@angular/core';
import { PatientApiService } from '../../../../core/services/patient-api.service';
import { Patient } from '../../../../core/models/patient.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent implements OnInit {
  patients$: Observable<Patient[]>;

  constructor(private patientService: PatientApiService) {
    this.patients$ = this.patientService.rechercherPatients({});
  }

  ngOnInit(): void {}

  onPatientSelected(patient: Patient): void {
    console.log('Patient selected:', patient);
  }

  onUrgence(event: { patient: Patient; motif: string }): void {
    alert(`URGENCE pour ${event.patient.nom}: ${event.motif}`);
  }
}
