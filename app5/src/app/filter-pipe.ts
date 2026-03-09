import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {

  transform(value:any, Sname: string): any {
    if (Sname == "") {
  return value;
}

const playerarray: any[] = [];

for (let i = 0; i < value.length; i++) {
  let TeamName: string = value[i].Team;
  let PlayerName: string = value[i].Name;

  if (
 TeamName.toLowerCase().startsWith(Sname.toLowerCase()) ||
 PlayerName.toLowerCase().startsWith(Sname.toLowerCase())
) {
  playerarray.push(value[i]);
}

}
    return playerarray;
  }

}
