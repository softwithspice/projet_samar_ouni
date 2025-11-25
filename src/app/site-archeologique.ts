export interface SiteArcheologique {
  id: string;
  nom: string; 
  photo: string;
  DateCreation: string;
  Ouvert: boolean;
  localisation: string;
  MontantPrevu: number;
   latitude: number,
   longitude: number,
  activites: Activite[];
  comments: Commentaire[];
}

export interface Activite {
  id: string;
  nom: string;
  description: string;
  prix: number;
  ouvert: boolean;
  photo: string;
}

export interface Commentaire {
  nom: string;
  message: string; 
}
