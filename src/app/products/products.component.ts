import { Component } from '@angular/core';
import { DataService } from '../data.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule,RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
products:any[]=[];
 par='';
constructor(private _DataService:DataService,private _ActivedRoute:ActivatedRoute){
  console.log("test")
  this.par=this._ActivedRoute.snapshot.params['category']
  console.log(this.par);
  this._DataService.getProducts(this.par).subscribe((data)=>{
this.products=data.
products
;
console.log(data)
  })
}

}