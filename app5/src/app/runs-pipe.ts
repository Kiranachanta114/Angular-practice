import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runs',
  standalone: true
})
export class RunsPipe implements PipeTransform {

  transform(value:any,K1:any,K2:any): any {
    let total_runs:any=value-(K1*4+K2*6)
    return total_runs;
  }

}
