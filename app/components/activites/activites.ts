import { Component, inject, OnInit  } from '@angular/core';
import { Commentaire, SiteArcheologique } from '../../site-archeologique';
import { MedinaService } from '../../service/medina-service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { EtoilePipe } from '../../pipe/etoile-pipe';
import { PrixPipe } from '../../pipe/prix-pipe';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Nav } from '../nav/nav';
import { Api } from '../../service/api';

@Component({
  selector: 'app-activites',
  imports: [DatePipe,EtoilePipe,PrixPipe,Nav,FormsModule,ReactiveFormsModule],
  templateUrl: './activites.html',
  styleUrl: './activites.css',
})

export class Activites implements OnInit {
medina?: SiteArcheologique ;
readonly medinaService:MedinaService=inject(MedinaService);
readonly apiService:Api=inject(Api);
route:ActivatedRoute=inject(ActivatedRoute);
cmntrForm = new FormGroup({
  cmntr: new FormControl('', { nonNullable: true })
});
weather:any;
ngOnInit() {
  this.route.params.subscribe(p => {
    const id = p['id'];
    this.medinaService.getMedinas().subscribe(medinas => {
      const med = medinas.find(m => m.id === id);
      this.medina = med;
        this.apiService.getapi(med!.latitude, med!.longitude)
                    .subscribe(data => {
            this.weather = data; 
            // console.log( this.weather.weather[0].description);
      })
    });
  });
 
}

ajouterCmntr() {
  const message: string = this.cmntrForm.get('cmntr')?.value ?? '';
  if( message!=''){
     const newComment: Commentaire = {
    nom: `Utilisateur${(this.medina?.comments?.length ?? 0) + 1}`,
    message: message
  };

  this.medina?.comments.push(newComment);
  this.medinaService.addComment(newComment)
  }
 

}



}








