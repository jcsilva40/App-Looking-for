import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {

  @Output() closeModal = new EventEmitter<void>();

  resetForm!: FormGroup;
  mensagem = '';
  tipoMensagem: 'sucesso' | 'erro' | '' = '';

  constructor(private fb: FormBuilder) {
    this.resetForm = this.fb.group(
      {
        novaSenha: ['', [Validators.required, Validators.minLength(6)]],
        confirmarSenha: ['', Validators.required]
      },
      {
        validators: this.senhasIguaisValidator
      }
    );
  }

  // Validador customizado
  senhasIguaisValidator(form: AbstractControl): ValidationErrors | null {
    const senha = form.get('novaSenha')?.value;
    const confirmarSenha = form.get('confirmarSenha')?.value;
    if (senha && confirmarSenha && senha !== confirmarSenha) {
      return { senhasDiferentes: true };
    }
    return null;
  }

  redefinirSenha() {
    if (this.resetForm.valid) {
      this.mensagem = 'Senha redefinida com sucesso!';
      this.tipoMensagem = 'sucesso';
      setTimeout(() => this.closeModal.emit(), 1500);
    } else if (this.resetForm.hasError('senhasDiferentes')) {
      this.mensagem = 'As senhas não coincidem';
      this.tipoMensagem = 'erro';
    } else {
      this.mensagem = 'Preencha todos os campos corretamente';
      this.tipoMensagem = 'erro';
    }
  }

  fechar() {
    this.closeModal.emit();
  }
}
