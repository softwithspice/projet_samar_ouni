import { Routes } from '@angular/router';
import { Menu } from './components/menu/menu';
import { Activites } from './components/activites/activites';
import { Medina } from './components/medina/medina';
import { Admin } from './components/admin/admin';
import { authGuard } from './auth-guard';


export const routes: Routes = [
    
    {path:"menu" ,component:Menu,
      children:[
          { path: '', component: Medina },
    {path:"activites/:id" ,component:Activites},]
    },
       { path: "admin", component:Admin,canActivate: [authGuard], 
  },
  
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: '**', redirectTo: 'menu' }     
];

  

