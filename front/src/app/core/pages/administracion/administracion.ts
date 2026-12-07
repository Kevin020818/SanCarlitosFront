
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';


import { PropietarioServices } from '../../../feactures/propietarios/services/propietario-services';
import { MascotasService } from '../../../feactures/mascotas/services/mascotas';
import { VeterinarioServices } from '../../../feactures/veterinarios/services/veterinario-services';
import { ConsultaServices } from '../../../feactures/consultas/services/consulta-services';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-administracion',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './administracion.html',
  styleUrl: './administracion.css'
})
export class Administracion implements OnInit {

  authService = inject(AuthService);

  private mascotasServices = inject(MascotasService);
  private propietarioServices = inject(PropietarioServices);
  private veterinarioServices = inject(VeterinarioServices);
  private consultaServices = inject(ConsultaServices);

  // Estadísticas del sistema
  totalMascotas = 0;
  totalPropietarios = 0;
  totalVeterinarios = 0;
  consultasMes = 0;

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {

    // TOTAL DE MASCOTAS
    this.mascotasServices.listarPaginado({
      pageNumber: 1,
      pageSize: 1
    }).subscribe({
      next: (respuesta) => {
        this.totalMascotas = respuesta.totalCount;
      },
      error: (error) => {
        console.error('Error al cargar mascotas:', error);
      }
    });

    // TOTAL DE PROPIETARIOS
    this.propietarioServices.listarPaginado({
      pageNumber: 1,
      pageSize: 1
    }).subscribe({
      next: (respuesta) => {
        this.totalPropietarios = respuesta.totalCount;
      },
      error: (error) => {
        console.error('Error al cargar propietarios:', error);
      }
    });

    // TOTAL DE VETERINARIOS
    this.veterinarioServices.listarPaginado({
      pageNumber: 1,
      pageSize: 1
    }).subscribe({
      next: (respuesta) => {
        this.totalVeterinarios = respuesta.totalCount;
      },
      error: (error) => {
        console.error('Error al cargar veterinarios:', error);
      }
    });

    // CONSULTAS DEL MES ACTUAL
    this.consultaServices.obtenerTodas().subscribe({
      next: (respuesta) => {

        const ahora = new Date();

        const mesActual = ahora.getMonth();
        const anioActual = ahora.getFullYear();

        this.consultasMes = respuesta.filter(consulta => {

          const fecha = new Date(consulta.fechaConsulta);

          return fecha.getMonth() === mesActual &&
                 fecha.getFullYear() === anioActual;

        }).length;

      },
      error: (error) => {
        console.error('Error al cargar consultas:', error);
      }
    });

  }

}
