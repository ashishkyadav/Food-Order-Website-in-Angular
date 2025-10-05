import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private router : Router) { }

  ngOnInit(): void {
  }

  mobileNumber: string = '';

  loginWithMobile() {
    if (this.mobileNumber && this.mobileNumber.length === 10) {
      alert(`Logging in with mobile number: ${this.mobileNumber}`);
      // Add real login logic here
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  }

  loginWithGoogle() {
    alert('Google login clicked');
  }

  loginWithFacebook() {
    alert('Facebook login clicked');
  }
}
