import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ages',
  standalone: true
})
export class AgesPipe implements PipeTransform {

  transform(value:any, ...args: any): any {
    let currentyear=new Date().getFullYear();
    let birthyear=new Date(value).getFullYear()
    let data1=currentyear-birthyear
    return data1;
  }

}
