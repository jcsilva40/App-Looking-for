import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  showForgotPassword = false;

  constructor(private fb: FormBuilder,
    private router: Router,
    private apiService: ApiService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      senha: ['', Validators.required]
    });
  }

 login() {
  if (this.loginForm.valid) {
    const { email, senha } = this.loginForm.value;

    this.apiService.login(email, senha).subscribe({
      next: (res) => {
        console.log('Resposta do login:', res);
        // Aqui você pode salvar o token no localStorage
        localStorage.setItem('token', res.token); // Supondo que a API retorne { token: '...' }
        alert(`Login realizado para ${email}`);
        this.entrar(); // Navega para sensores
      },
      error: (err) => {
        console.error('Erro no login:', err);
        alert('Usuário ou senha inválidos');
      }
    });

  } else {
    alert('Preencha usuário e senha');
  }
}


  openForgotPassword() {
    this.showForgotPassword = true;
  }

  closeForgotPassword() {
    this.showForgotPassword = false;
  }

  entrar() {
    this.router.navigate(['/sensores']);
  }
}

