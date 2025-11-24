import { Component, inject, OnInit } from '@angular/core';
import { SiteArcheologique } from '../../site-archeologique';
import { MedinaService } from '../../service/medina-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav implements OnInit {
medinas:SiteArcheologique[]=[];
readonly medinaService:MedinaService=inject(MedinaService);
ngOnInit():void{
  this.displayMedinas();
}
displayMedinas(){
  this.medinaService.getMedinas().subscribe(data=>this.medinas=data)
}
}
