import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

import { Mascota } from '../../models/mascota';
import { MascotaService } from '../../services/mascota.service';
import { MascotaForm } from '../../components/mascota-form/mascota-form';
import { ConfirmarDialog } from '../../components/confirmar-dialog/confirmar-dialog';
import { ReportesServices } from '../../service/reportes-service';
import { Reporte } from '../../models/reporte';

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './reportes-list.html',
  styleUrl: './reportes-list.css'
})
export class ReportesList implements OnInit {

  private reporteService = inject(ReportesServices);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  columnas: string[] = [
    'veterinarioId',
    'veterinarioNombre',
    'cantidadConsultas',
    'ingresosConsultas',
    'ingresosTratamientos',
    'ingresosTotal',  
    'promedioConsulta'
  ];

  dataSource = new MatTableDataSource<Reporte>([]);

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {

    this.reporteService.listar().subscribe({
      next: (respuesta) => {
        this.dataSource.data = respuesta;
      },
      error: () => {
        this.mensaje('Error al cargar los reportes');
      }
    });
  }

  private mensaje(texto: string): void {

    this.snackBar.open(texto, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }

}
