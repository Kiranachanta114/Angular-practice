import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-students',
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
show=true
students:any;
  constructor()
  {
    this.students=[
      {
        "sid":1,
        "sname":"Kiran",
        "sgrade":"C",
        "sfee":20000
      },
      {
        "sid":2,
        "sname":"Ajay",
        "sgrade":"B",
        "sfee":30000
      },
      {
        "sid":3,
        "sname":"Ani",
        "sgrade":"C",
        "sfee":40000
      },
      {
        "sid":4,
        "sname":"raj",
        "sgrade":"A",
        "sfee":50000
      }
    ]
  }
}
