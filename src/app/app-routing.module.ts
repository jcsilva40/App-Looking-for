import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterLinkComponent } from './components/register-link/register-link.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { SensoresComponent } from './sensores/sensores.component';

const routes: Routes = [
  { path: '', component: LoginComponent },          
  { path: 'cadastrar', component: RegisterLinkComponent },  
  { path: 'recuperar-senha', component: ForgotPasswordComponent }, 
  { path: 'sensores', component: SensoresComponent},
  { path: '**', redirectTo: '' } 
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
