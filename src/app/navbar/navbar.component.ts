import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
login:any;
constructor(private _DataService:DataService,private _Router:Router){
}
 ngOnInit(): void {
     this._DataService.islogined.subscribe((x)=>{
this.login=x;
  })
 }

 logOut(){
    this._Router.navigate(['/login']);
    this._DataService.islogined.next(false);
 }
}
