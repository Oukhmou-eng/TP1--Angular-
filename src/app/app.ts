import { Component } from '@angular/core';
import { SalutationComponent } // ← Nouveau
from './salutation/salutation.js'; // ← Nouveau

import { Profil } from './profil/profil.js'; // ← Nouveau
@Component({
selector: 'app-root',
standalone: true,
imports: [SalutationComponent, Profil], // ← OBLIGATOIRE
templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class App {
  titre = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee = 2025;
  version = 'Angular v20';


  Prenom = "Marouane "; 
  
  noteMax=20; 
  estEtudiant=true;

}