import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { Patient, StatutPatient, ConstantesVitales } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientApiService {
  private readonly fhirBaseUrl = 'https://hapi.fhir.org/baseR4';

  constructor(private http: HttpClient) {}

  // GET - Liste des patients avec filtres FHIR
  rechercherPatients(params: {
    nom?: string;
    prenom?: string;
    dateNaissance?: string;
    _count?: number;
  }): Observable<Patient[]> {
    let httpParams = new HttpParams();
    if (params.nom) httpParams = httpParams.set('family', params.nom);
    if (params.prenom) httpParams = httpParams.set('given', params.prenom);
    if (params.dateNaissance) httpParams = httpParams.set('birthdate', params.dateNaissance);
    httpParams = httpParams.set('_count', params._count ?? 20);

    return this.http.get<any>(`${this.fhirBaseUrl}/Patient`, {
      params: httpParams,
      headers: { Accept: 'application/fhir+json' }
    }).pipe(
      map(bundle => bundle.entry?.map((e: any) => this.fhirVersPatient(e.resource)) ?? []),
      retry(2),
      catchError(this.gererErreur)
    );
  }

  // GET - Dossier patient complet
  getDossierPatient(id: string): Observable<Patient> {
    return this.http.get<any>(`${this.fhirBaseUrl}/Patient/${id}`).pipe(
      map(fhir => this.fhirVersPatient(fhir))
    );
  }

  // POST - Créer un nouveau patient (Format FHIR)
  creerPatient(patient: Patient): Observable<Patient> {
    const fhirPatient = this.patientVersFhir(patient);
    return this.http.post<any>(`${this.fhirBaseUrl}/Patient`, fhirPatient).pipe(
      map(fhir => this.fhirVersPatient(fhir))
    );
  }

  // PUT - Mettre à jour un patient
  modifierPatient(id: string, patient: Patient): Observable<Patient> {
    const fhirPatient = this.patientVersFhir(patient);
    return this.http.put<any>(`${this.fhirBaseUrl}/Patient/${id}`, fhirPatient).pipe(
      map(fhir => this.fhirVersPatient(fhir))
    );
  }

  // GET - Observations (Constantes vitales)
  getObservations(patientId: string): Observable<any[]> {
    return this.http.get<any>(`${this.fhirBaseUrl}/Observation`, {
      params: new HttpParams().set('patient', patientId).set('_category', 'vital-signs'),
      headers: { Accept: 'application/fhir+json' }
    }).pipe(
      map(bundle => bundle.entry?.map((e: any) => this.fhirVersConstantes(e.resource)) ?? [])
    );
  }

  // Mappers FHIR <=> Patient
  private fhirVersPatient(fhir: any): Patient {
    return {
      id: fhir.id,
      nom: fhir.name?.[0]?.family,
      prenom: fhir.name?.[0]?.given?.[0],
      dateNaissance: new Date(fhir.birthDate),
      genre: fhir.gender === 'male' ? 'M' : (fhir.gender === 'female' ? 'F' : 'O'),
      ins: fhir.identifier?.find((i: any) => i.system === 'urn:oid:1.2.250.1.213.1.4.2.1')?.value || '123456789012345',
      tel: fhir.telecom?.find((t: any) => t.system === 'phone')?.value,
      email: fhir.telecom?.find((t: any) => t.system === 'email')?.value,
      medecinTraitantId: '', 
      statut: StatutPatient.ACTIF,
      allergies: [],
      antecedents: [],
      traitementEnCours: [],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };
  }

  private patientVersFhir(p: Patient): any {
    return {
      resourceType: 'Patient',
      id: p.id,
      name: [{ family: p.nom, given: [p.prenom] }],
      gender: p.genre === 'M' ? 'male' : (p.genre === 'F' ? 'female' : 'other'),
      birthDate: p.dateNaissance.toISOString().split('T')[0]
    };
  }

  private fhirVersConstantes(f: any): ConstantesVitales {
    return {
      date: new Date(f.effectiveDateTime),
      poids: f.valueQuantity?.value, // Note: Simplified mapping from FHIR
      taille: 0, 
      tension: { systolique: 0, diastolique: 0 },
      temperature: 0,
      frequenceCardiaque: 0
    };
  }

  private gererErreur(error: any): Observable<never> {
    let message = 'Erreur serveur inattendue';
    if (error.status === 0) message = 'Connexion impossible au serveur FHIR';
    if (error.status === 401) message = 'Session expirée - reconnectez-vous';
    if (error.status === 403) message = 'Accès refusé - droits insuffisants';
    if (error.status === 404) message = 'Ressource introuvable';
    console.error('[PatientApiService]', error);
    return throwError(() => new Error(message));
  }
}
