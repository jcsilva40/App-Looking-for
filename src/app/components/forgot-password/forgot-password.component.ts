import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  @Output() close = new EventEmitter<void>();

  emailForm!: FormGroup;
  codigoForm!: FormGroup;
  codigoEnviado = false;
  mensagem: string = '';
  resetSenhaModal = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private apiService: ApiService
  ) { }

  ngOnInit(): void {
    this.emailForm = this.fb.group({
      emailOuCelular: ['', Validators.required]
    });

    this.codigoForm = this.fb.group({
      codigo: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]]
    });
  }

  enviarCodigo() {
    if (this.emailForm.valid) {
      const email = this.emailForm.value.emailOuCelular;
      this.apiService.enviarCodigo(email).subscribe({
        next: (res) => {
          this.codigoEnviado = true;
          this.mensagem = res.message;
        },
        error: (err) => this.mensagem = err.error?.message || 'Erro ao enviar código'
      });
    } else {
      this.mensagem = 'Informe email ou celular';
    }
  }

  validarCodigo() {
    if (this.codigoForm.valid) {
      const codigo = this.codigoForm.value.codigo;
      const email = this.emailForm.value.emailOuCelular;
      this.apiService.validarCodigo(email, codigo).subscribe({
        next: () => this.resetSenhaModal = true,
        error: (err) => this.mensagem = err.error?.message || 'Código inválido'
      });
    } else {
      this.mensagem = 'Digite o código de 4 dígitos';
    }
  }

  closeModal() {
    this.close.emit();
    this.router.navigate(['/login']);
  }

  fecharResetSenha() {
    this.resetSenhaModal = false;
    this.closeModal();
  }

}
