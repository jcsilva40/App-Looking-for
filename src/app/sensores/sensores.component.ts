import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

interface Sensor {
  id: number;
  nome: string;
}

@Component({
  selector: 'app-sensores',
  standalone: false,
  templateUrl: './sensores.component.html',
  styleUrls: ['./sensores.component.scss']
})
export class SensoresComponent implements OnInit {

  sensores: Sensor[] = [];

  constructor(
    private router: Router,
    private apiService: ApiService
  ) { }

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.apiService.getSensores(token).subscribe({
      next: (sensores) => {
        this.sensores = sensores;
      },
      error: (err) => {
        console.error('Erro ao buscar sensores:', err);
        alert('Erro ao carregar sensores. Faça login novamente.');
        this.router.navigate(['/login']);
      }
    });
  }


  voltar() {
    this.router.navigate(['/login']);
  }

  emitirBeep(sensor: Sensor) {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Token não encontrado. Faça login novamente.');
      this.router.navigate(['/login']);
      return;
    }

    this.apiService.beepSensor(token, sensor.id).subscribe({
      next: (res) => {
        alert(res.message); // Resposta do back-end
      },
      error: (err) => {
        console.error('Erro ao emitir beep:', err);
        alert('Erro ao emitir beep no sensor.');
      }
    });
  }

  renomearSensor(sensor: Sensor, novoNome: string) {
  if (novoNome.trim() === '') return;

  const token = localStorage.getItem('token');
  if (!token) {
    alert('Token não encontrado. Faça login novamente.');
    this.router.navigate(['/login']);
    return;
  }

  this.apiService.renomearSensor(token, sensor.id, novoNome).subscribe({
    next: (res) => {
      sensor.nome = res.sensor.nome; // Atualiza nome com o retorno do back-end
      alert(res.message);
    },
    error: (err) => {
      console.error('Erro ao renomear sensor:', err);
      alert(err.error?.message || 'Erro ao renomear sensor.');
    }
  });
}


}
