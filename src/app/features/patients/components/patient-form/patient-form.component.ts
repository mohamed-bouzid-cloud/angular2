import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientApiService } from '../../../../core/services/patient-api.service';
import { StatutPatient, NiveauUrgence } from '../../../../core/models/patient.model';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.scss']
})
export class PatientFormComponent implements OnInit {
  patientForm: FormGroup;
  isEditMode = false;
  patientId?: string;

  statuts = Object.values(StatutPatient);
  urgences = Object.values(NiveauUrgence);

  constructor(
    private fb: FormBuilder,
    private patientService: PatientApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.patientForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      dateNaissance: ['', Validators.required],
      genre: ['M', Validators.required],
      ins: ['', [Validators.required, Validators.pattern(/^\d{15}$/)]],
      tel: ['', Validators.required],
      email: ['', [Validators.email]],
      statut: [StatutPatient.ACTIF, Validators.required],
      niveauUrgence: [NiveauUrgence.LEGER]
    });
  }

  ngOnInit(): void {
    this.patientId = this.route.snapshot.params['id'];
    if (this.patientId) {
      this.isEditMode = true;
      this.patientService.getDossierPatient(this.patientId).subscribe(patient => {
        this.patientForm.patchValue({
          ...patient,
          dateNaissance: new Date(patient.dateNaissance).toISOString().split('T')[0]
        });
      });
    }
  }

  onSubmit(): void {
    if (this.patientForm.valid) {
      const patientData = this.patientForm.value;
      if (this.isEditMode && this.patientId) {
        this.patientService.modifierPatient(this.patientId, patientData).subscribe(() => {
          this.router.navigate(['/patients']);
        });
      } else {
        this.patientService.creerPatient(patientData).subscribe(() => {
          this.router.navigate(['/patients']);
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/patients']);
  }
}
