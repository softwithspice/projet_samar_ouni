import { Component, inject, OnInit } from '@angular/core';
import { SiteArcheologique } from '../../site-archeologique';
import { MedinaService } from '../../service/medina-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-medina',
  imports: [RouterLink],
  templateUrl: './medina.html',
  styleUrl: './medina.css',
})
export class Medina implements OnInit{
medinas:SiteArcheologique[]=[];

readonly medinaService:MedinaService=inject(MedinaService);
ngOnInit():void{
  this.displayMedinas();
}
displayMedinas(){
  this.medinaService.getMedinas().subscribe(data=>this.medinas=data)
}
}


