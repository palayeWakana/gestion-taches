import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  loginData = {
    username: '',
    password: ''
  };

  isLoading = false;
  showPassword = false;

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    if (this.loginData.username && this.loginData.password) {
      this.isLoading = true;
      
      // Simulation d'une authentification
      setTimeout(() => {
        this.isLoading = false;
        // Redirection vers le dashboard après connexion réussie
        this.router.navigate(['/dashboard']);
      }, 1500);
    }
  }

  onCreateAccount() {
    // Logique pour créer un compte (à implémenter)
    console.log('Créer un compte');
  }

  onForgotPassword() {
    // Logique pour mot de passe oublié (à implémenter)
    console.log('Mot de passe oublié');
  }
}