import { Component } from '@angular/core';
import { Reporte } from '../../models/reporte';
import { ReporteService } from '../../service/reportes-service';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';


@Component({
  selector: 'app-reporte',
  templateUrl: './reporte.component.html',
  styleUrls: ['./reporte.component.css']
})

imports: [
  FormsModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatIconModule,
  MatTableModule
]
export class ReporteComponent {

  fechaInicio: string = '';
  fechaFin: string = '';

  reportes: Reporte[] = [];

  cargando = false;
  consultado = false;

  displayedColumns: string[] = [
    'veterinarioNombre',
    'cantidadConsultas',
    'ingresosConsultas',
    'ingresosTratamientos',
    'ingresosTotal',
    'promedioConsulta'
  ];

  constructor(private reporteService: ReporteService) {}

  filtrarReporte(): void {

    if (!this.fechaInicio || !this.fechaFin) {
      return;
    }

    if (this.fechaInicio > this.fechaFin) {
      return;
    }

    this.cargando = true;
    this.consultado = true;

    this.reporteService.obtenerReporte(
      this.fechaInicio,
      this.fechaFin
    ).subscribe({
      next: (data) => {
        this.reportes = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al obtener reporte:', error);
        this.cargando = false;
        this.reportes = [];
      }
    });
  }

  get totalConsultas(): number {
    return this.reportes.reduce(
      (total, r) => total + r.cantidadConsultas, 0
    );
  }

  get totalIngresos(): number {
    return this.reportes.reduce(
      (total, r) => total + r.ingresosTotal, 0
    );
  }

  get totalTratamientos(): number {
    return this.reportes.reduce(
      (total, r) => total + r.ingresosTratamientos, 0
    );
  }

}