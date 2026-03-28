import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {

  username = '';
  password = '';
  errorMsg = '';

  correctUsername = 'admin';
  correctPassword = '1234';

  constructor(private router: Router) {}

  onLogin() {
    if (
      this.username === this.correctUsername &&
      this.password === this.correctPassword
    ) {
      localStorage.setItem('isLoggedIn', 'true');

      this.router.navigate(['/home']);
    } else {
      this.errorMsg = 'Invalid username or password';
    }
  }
}