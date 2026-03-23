export enum StatutPatient {
  ACTIF = 'ACTIF',
  ARCHIVE = 'ARCHIVE',
  DECEDE = 'DECEDE'
}

export enum NiveauUrgence {
  LEGER = 'LEGER',
  MODERE = 'MODERE',
  GRAVE = 'GRAVE',
  CRITIQUE = 'CRITIQUE'
}

export interface Adresse {
  rue: string;
  ville: string;
  codePostal: string;
}

export interface Allergie {
  type: string;
  critique: boolean;
}

export interface ConstantesVitales {
  date: Date;
  poids: number;
  taille: number;
  tension: { systolique: number; diastolique: number };
  temperature: number;
  frequenceCardiaque: number;
}

export interface Patient {
  id: string;
  nom: string;
  prenom: string;
  dateNaissance: Date;
  genre: 'M' | 'F' | 'O';
  ins: string;
  tel: string;
  email?: string;
  medecinTraitantId: string;
  statut: StatutPatient;
  niveauUrgence?: NiveauUrgence;
  allergies: Allergie[];
  antecedents: string[];
  traitementEnCours: string[];
  dernieresConstantes?: ConstantesVitales;
  dateCreation: Date;
  dateDerniereModification: Date;
}
