import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { RegisterLinkComponent } from './components/register-link/register-link.component';
import { MatIconModule } from '@angular/material/icon';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { SensoresComponent } from './sensores/sensores.component';
import { MatButtonModule } from '@angular/material/button';
import { provideHttpClient } from '@angular/common/http'; 



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterLinkComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    SensoresComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    
  ],
  bootstrap: [AppComponent],

  providers:[
     provideHttpClient() 
  ]
})
export class AppModule { }
