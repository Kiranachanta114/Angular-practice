import { Component } from '@angular/core';
import { Products } from '../products';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-c1',
  imports: [CommonModule],
  templateUrl: './c1.html',
  styleUrl: './c1.css',
  standalone: true,
})
export class C1 {
products:any;
constructor(service:Products){
this.products=service.getproduct()
}
}
