import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
   imports: [FormsModule,CommonModule]

})
export class HeaderComponent {
  title = 'My Header';
  num1=0;
  num2=0;
  name="";
  email="";
  isLoggedIn=true;

  menuItems=["Home","About","Contact","Services","Blog"];

  changeTitle(event:Event) {
   alert("Title changed!");
   console.log("Event:", event);
   this.title="New Header Title";
  }
  onNameChange(event:any){
    console.log("Name changed:", event);
    console.log("Name changed:", event.target.value);
  }

  add(a:number,b:number){
    alert("Sum: "+(a+b));
  }


}
