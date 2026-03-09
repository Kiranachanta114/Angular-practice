import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgesPipe } from '../ages-pipe';
import { RunsPipe } from '../runs-pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../filter-pipe';

@Component({
  selector: 'app-players',
  imports: [CommonModule,AgesPipe,RunsPipe, FormsModule,FilterPipe],
  templateUrl: './players.html',
  styleUrl: './players.css',
})
export class Players {
players:any;
search:string="";
constructor(){
  this.players=[
    {
      "Name":"Virat",
      "Team":"India",
      "DOB":"05/11/1988",
      "Runs":28000,
      "Fours":2772,
      "sixes":322,

    },
    {
      "Name":"Rohit",
      "Team":"India",
      "DOB":"05/31/1987",
      "Runs":20000,
      "Fours":1902,
      "sixes":650,

    },
    {
      "Name":"Gayle",
      "Team":"West Indies",
      "DOB":"03/08/1983",
      "Runs":19000,
      "Fours":2300,
      "sixes":553,

    },
     {
      "Name":"MSD",
      "Team":"India",
      "DOB":"07/07/1981",
      "Runs":21000,
      "Fours":2400,
      "sixes":352,

    },

    {
      "Name":"Virat",
      "Team":"India",
      "DOB":"05/11/1988",
      "Runs":28000,
      "Fours":2772,
      "sixes":322,

    },
    {
      "Name":"Rohit",
      "Team":"India",
      "DOB":"05/31/1987",
      "Runs":20000,
      "Fours":1902,
      "sixes":650,

    },
    {
      "Name":"Gayle",
      "Team":"West Indies",
      "DOB":"03/08/1983",
      "Runs":19000,
      "Fours":2300,
      "sixes":553,

    },
     {
      "Name":"MSD",
      "Team":"India",
      "DOB":"07/07/1981",
      "Runs":21000,
      "Fours":2400,
      "sixes":352,

    },
  ]
}
}
