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

  name="";
  email="";
  isLoggedIn=false;

  menuItems=["Home","About","Contact","Services","Blog"];

  changeTitle() {
    this.title = 'Title Changed';
  }


}
