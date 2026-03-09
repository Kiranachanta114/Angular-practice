import { Component } from '@angular/core';
import { Products } from '../products';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-c2',
  imports: [CommonModule],
  templateUrl: './c2.html',
  styleUrl: './c2.css',
})
export class C2 {
  products:any;
  constructor(service:Products){
    this.products=service.getproduct()
  }

}
