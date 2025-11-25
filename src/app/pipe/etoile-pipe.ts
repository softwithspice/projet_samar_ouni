import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etoile'
})
export class EtoilePipe implements PipeTransform {

  transform(nom:string |undefined,nb:number): string {
    return "*".repeat(nb)+nom+'*'.repeat(nb);
  }

}
