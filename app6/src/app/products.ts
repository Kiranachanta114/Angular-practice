import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Products {
  products:any;
  getproduct(){
    return(
    this.products=[
      {
        "pid":1,
        "pname":"soap"
      },
      {
        "pid":2,
        "pname":"shampoo"
      },
      {
        "pid":3,
        "pname":"detergent"
      }
    ]
  )
  }
}
