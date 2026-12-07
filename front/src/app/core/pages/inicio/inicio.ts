import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';

import { AuthService } from '../../services/auth.service';
import { PropietarioServices } from '../../../feactures/propietarios/services/propietario-services';
import { ConsultaServices } from '../../../feactures/consultas/services/consulta-services';
import { MascotasService } from '../../../feactures/mascotas/services/mascotas';

interface DiaCalendario {
  numero: number;
  fecha: Date;
  tieneConsultas: boolean;
  esHoy: boolean;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {

  authService = inject(AuthService);

  private mascotasService = inject(MascotasService);
  private propietariosServices = inject(PropietarioServices);
  private consultasServices = inject(ConsultaServices);

  totalMascotas = 0;
  totalPropietarios = 0;
  totalConsultas = 0;
  consultasEsteMes = 0;

  // CALENDARIO
  mesActual = new Date();
  diasCalendario: (DiaCalendario | null)[] = [];
  fechasConConsultas = new Set<string>();

  // TODAS LAS CONSULTAS
  todasLasConsultas: any[] = [];

  // PANEL DE CONSULTAS DEL DÍA
  mostrarPanelDia = false;
  fechaSeleccionada: Date | null = null;
  consultasDelDia: any[] = [];

  ngOnInit(): void {
    this.generarCalendario();
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {

    // TOTAL DE MASCOTAS
    this.mascotasService.listarPaginado({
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
    this.propietariosServices.listarPaginado({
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

    // TOTAL DE CONSULTAS
    this.consultasServices.obtenerTodas().subscribe({
      next: (respuesta) => {

        this.todasLasConsultas = respuesta;

        this.totalConsultas = respuesta.length;

        const fechaActual = new Date();

        this.consultasEsteMes = respuesta.filter(consulta => {
          const fechaConsulta = new Date(consulta.fechaConsulta);

          return fechaConsulta.getMonth() === fechaActual.getMonth()
            && fechaConsulta.getFullYear() === fechaActual.getFullYear();
        }).length;

        // GUARDAR FECHAS QUE TIENEN CONSULTAS
        this.fechasConConsultas.clear();

        respuesta.forEach(consulta => {
          const fecha = new Date(consulta.fechaConsulta);

          if (!isNaN(fecha.getTime())) {
            this.fechasConConsultas.add(
              this.obtenerClaveFecha(fecha)
            );
          }
        });

        this.generarCalendario();

      },
      error: (error) => {
        console.error('Error al cargar consultas:', error);
      }
    });
  }

  // GENERAR LOS DÍAS DEL MES
  generarCalendario(): void {

    const anio = this.mesActual.getFullYear();
    const mes = this.mesActual.getMonth();

    const primerDia = new Date(anio, mes, 1);
    const ultimoDia = new Date(anio, mes + 1, 0);

    // LUNES COMO PRIMER DÍA
    const espaciosIniciales = (primerDia.getDay() + 6) % 7;

    const hoy = new Date();

    this.diasCalendario = [];

    // ESPACIOS VACÍOS
    for (let i = 0; i < espaciosIniciales; i++) {
      this.diasCalendario.push(null);
    }

    // DÍAS DEL MES
    for (let numero = 1; numero <= ultimoDia.getDate(); numero++) {

      const fecha = new Date(anio, mes, numero);

      const claveFecha = this.obtenerClaveFecha(fecha);

      this.diasCalendario.push({
        numero,
        fecha,
        tieneConsultas: this.fechasConConsultas.has(claveFecha),
        esHoy: claveFecha === this.obtenerClaveFecha(hoy)
      });
    }
  }

  // FORMATO DE FECHA PARA COMPARAR
  private obtenerClaveFecha(fecha: Date): string {

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  }

  // ABRIR PANEL DE CONSULTAS DEL DÍA
  abrirPanelDia(dia: DiaCalendario): void {

    this.fechaSeleccionada = dia.fecha;

    const fechaSeleccionada = this.obtenerClaveFecha(dia.fecha);

    this.consultasDelDia = this.todasLasConsultas.filter(consulta => {

      const fechaConsulta = new Date(consulta.fechaConsulta);

      if (isNaN(fechaConsulta.getTime())) {
        return false;
      }

      return this.obtenerClaveFecha(fechaConsulta) === fechaSeleccionada;
    });

    this.mostrarPanelDia = true;
  }

  // CERRAR PANEL Y VOLVER AL CALENDARIO
  cerrarPanelDia(): void {

    this.mostrarPanelDia = false;
    this.fechaSeleccionada = null;
    this.consultasDelDia = [];
  }

  // FECHA SELECCIONADA EN TEXTO
  get fechaSeleccionadaTexto(): string {

    if (!this.fechaSeleccionada) {
      return '';
    }

    return this.fechaSeleccionada.toLocaleDateString('es-BO', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  // OBTENER HORA DE UNA CONSULTA
  obtenerHora(fecha: string): string {

    const fechaConsulta = new Date(fecha);

    if (isNaN(fechaConsulta.getTime())) {
      return 'Hora no disponible';
    }

    return fechaConsulta.toLocaleTimeString('es-BO', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // NOMBRE DEL MES
  get nombreMes(): string {

    return this.mesActual.toLocaleDateString('es-BO', {
      month: 'long',
      year: 'numeric'
    });
  }

  // MES ANTERIOR
  mesAnterior(): void {

    this.mesActual = new Date(
      this.mesActual.getFullYear(),
      this.mesActual.getMonth() - 1,
      1
    );

    this.generarCalendario();
  }

  // MES SIGUIENTE
  mesSiguiente(): void {

    this.mesActual = new Date(
      this.mesActual.getFullYear(),
      this.mesActual.getMonth() + 1,
      1
    );

    this.generarCalendario();
  }
}