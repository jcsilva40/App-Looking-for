import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ApiResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // Registro
  register(nome: string, email: string, senha: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, { nome, email, senha });
  }

  // Login
  login(email: string, senha: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, { email, senha });
  }

  // Listar sensores
  getSensores(token: string): Observable<any> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.baseUrl}/sensores`, { headers });
  }

  // Beep no sensor
  beepSensor(token: string, id: number): Observable<any> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.baseUrl}/sensores/beep/${id}`, {}, { headers });
  }

  // Renomear sensor
  renomearSensor(token: string, id: number, novoNome: string): Observable<any> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put(`${this.baseUrl}/sensores/${id}`, { nome: novoNome }, { headers });
  }


enviarCodigo(email: string): Observable<ApiResponse> {
  return this.http.post<ApiResponse>(`${this.baseUrl}/auth/recuperar-senha`, { email });
}

validarCodigo(email: string, codigo: string): Observable<ApiResponse> {
  return this.http.post<ApiResponse>(`${this.baseUrl}/auth/validar-codigo`, { email, codigo });
}

resetSenha(email: string, novaSenha: string): Observable<ApiResponse> {
  return this.http.post<ApiResponse>(`${this.baseUrl}/auth/reset-senha`, { email, novaSenha });
}


}
