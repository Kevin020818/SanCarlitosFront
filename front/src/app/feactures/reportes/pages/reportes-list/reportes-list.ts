
import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export interface Reporte {
  veterinarioId: number;
  veterinarioNombre: string;
  cantidadConsultas: number;
  ingresosConsultas: number;
  ingresosTratamientos: number;
  ingresosTotal: number;
  promedioConsulta: number;
}

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrencyPipe,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './reportes-list.html',
  styleUrl: './reportes-list.css'
})
export class ReporteComponent {

  private http = inject(HttpClient);

  // Cambiar por la URL real de tu backend
  private apiUrl = 'https://localhost:7000/api/Reporte';

  fechaInicio: string = '';
  fechaFinal: string = '';

  reportes: Reporte[] = [];

  columnas: string[] = [
    'veterinarioId',
    'veterinarioNombre',
    'cantidadConsultas',
    'ingresosConsultas',
    'ingresosTratamientos',
    'ingresosTotal',
    'promedioConsulta'
  ];

  cargando = false;
  mensajeError = '';

  verReporte(): void {

    this.mensajeError = '';

    // Validar fechas
    if (!this.fechaInicio || !this.fechaFinal) {
      this.mensajeError = 'Debe seleccionar una fecha de inicio y una fecha final.';
      return;
    }

    if (this.fechaInicio > this.fechaFinal) {
      this.mensajeError = 'La fecha inicial no puede ser mayor que la fecha final.';
      return;
    }

    this.cargando = true;
    this.reportes = [];

    this.http.get<Reporte[]>(this.apiUrl, {
      params: {
        fechaInicio: this.fechaInicio,
        fechaFinal: this.fechaFinal
      }
    }).subscribe({

      next: (respuesta) => {
        this.reportes = respuesta;
        this.cargando = false;
      },

      error: (error) => {
        console.error('Error al obtener el reporte:', error);

        this.mensajeError = 'No se pudo obtener el reporte. Verifique la conexión con el servidor.';
        this.cargando = false;
      }

    });
  }

  get totalConsultas(): number {
    return this.reportes.reduce(
      (total, item) => total + item.cantidadConsultas, 0
    );
  }

  get totalIngresos(): number {
    return this.reportes.reduce(
      (total, item) => total + item.ingresosTotal, 0
    );
  }

  get totalTratamientos(): number {
    return this.reportes.reduce(
      (total, item) => total + item.ingresosTratamientos, 0
    );
  }

}

