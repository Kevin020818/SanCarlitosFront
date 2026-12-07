import {ChangeDetectorRef,Component,OnDestroy,inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize, Subscription } from 'rxjs';

import { ReporteServices } from '../../services/reporte-services';
import { ReporteIngresosModel } from '../../models/reporte-ingresos.model';

@Component({
  selector: 'app-reporte-ingresos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './ingresos-veterinarios.html',
  styleUrl: './ingresos-veterinarios.css'
})
export class ReporteIngresos implements OnDestroy {

  // INYECCIÓN DE DEPENDENCIAS CON inject()
  private reporteServices = inject(ReporteServices);
  private cdr = inject(ChangeDetectorRef);

  reporte: ReporteIngresosModel | null = null;

  inicio = '';
  fin = '';

  cargando = false;
  mensajeError = '';

  veterinarioSeleccionado: any = null;
  veterinarioSeleccionadoIndex = -1;

  fotosVeterinarios: { [indice: number]: string } = {};

  private solicitudReporte?: Subscription;

  // GENERAR REPORTE AUTOMÁTICAMENTE
  generarReporte(): void {

    console.log('GENERAR REPORTE EJECUTADO');

    console.log('Inicio:', this.inicio);
    console.log('Fin:', this.fin);

    if (!this.inicio || !this.fin) {
      return;
    }

    if (this.inicio > this.fin) {

      this.solicitudReporte?.unsubscribe();

      this.reporte = null;
      this.veterinarioSeleccionado = null;
      this.veterinarioSeleccionadoIndex = -1;

      this.cargando = false;

      this.mensajeError =
        'La fecha inicial no puede ser mayor que la final.';

      return;
    }

    // CANCELAR SOLICITUD ANTERIOR
    this.solicitudReporte?.unsubscribe();

    this.cargando = true;
    this.mensajeError = '';
    this.reporte = null;

    this.veterinarioSeleccionado = null;
    this.veterinarioSeleccionadoIndex = -1;

    console.log('ENVIANDO PETICIÓN AL BACKEND');

    this.solicitudReporte = this.reporteServices
      .obtenerIngresosVeterinarios(this.inicio, this.fin)
      .pipe(
        finalize(() => {
          this.cargando = false;
        })
      )
      .subscribe({

        next: (respuesta) => {

          console.log('RESPUESTA RECIBIDA DEL BACKEND');

          this.reporte = respuesta;

          if (respuesta.veterinarios?.length > 0) {
            this.seleccionarVeterinario(0);
          }

          this.cargando = false;

          this.cdr.detectChanges();

          console.log('VISTA ACTUALIZADA');
        },

        error: (error) => {

          console.error(
            'Error al obtener reporte:',
            error
          );

          this.mensajeError =
            error.error?.mensaje ||
            'No se pudo generar el reporte de ingresos.';
        }
      });
  }

  // CANCELAR SUSCRIPCIÓN AL SALIR
  ngOnDestroy(): void {
    this.solicitudReporte?.unsubscribe();
  }

  // SELECCIONAR VETERINARIO
  seleccionarVeterinario(indice: number): void {

    this.veterinarioSeleccionadoIndex = indice;

    this.veterinarioSeleccionado =
      this.reporte?.veterinarios[indice] ?? null;
  }

  // CAMBIAR FOTO DEL VETERINARIO
  cambiarFoto(event: Event, indice: number): void {

    const archivo =
      (event.target as HTMLInputElement).files?.[0];

    if (!archivo) {
      return;
    }

    if (!archivo.type.startsWith('image/')) {

      this.mensajeError =
        'Selecciona un archivo de imagen válido.';

      return;
    }

    this.mensajeError = '';

    const lector = new FileReader();

    lector.onload = () => {
      this.fotosVeterinarios[indice] =
        lector.result as string;
    };

    lector.readAsDataURL(archivo);
  }

  // OBTENER EL MAYOR INGRESO
  get ingresoMaximo(): number {

    if (!this.reporte?.veterinarios.length) {
      return 0;
    }

    return Math.max(
      ...this.reporte.veterinarios.map(
        v => v.ingresoTotal
      )
    );
  }

  // CALCULAR ALTURA DE LAS BARRAS
  alturaBarra(ingreso: number): number {

    if (this.ingresoMaximo === 0) {
      return 0;
    }

    return (ingreso / this.ingresoMaximo) * 100;
  }

  // CALCULAR PORCENTAJE
  porcentajeVeterinario(ingreso: number): number {

    const total =
      this.reporte?.resumenGeneral.ingresoTotal ?? 0;

    if (total === 0) {
      return 0;
    }

    return (ingreso / total) * 100;
  }

  // DISTRIBUCIÓN DEL GRÁFICO CIRCULAR
  get gradienteDistribucion(): string {

    const veterinarios =
      this.reporte?.veterinarios ?? [];

    const colores = [
      '#1684ce',
      '#36a875',
      '#7658bd',
      '#0ca3aa',
      '#e6a23c',
      '#e46c87'
    ];

    const total = veterinarios.reduce(
      (suma, v) => suma + v.ingresoTotal,
      0
    );

    if (total === 0) {
      return 'conic-gradient(#e5e7eb 0% 100%)';
    }

    let acumulado = 0;

    const segmentos = veterinarios.map((v, i) => {

      const porcentaje =
        (v.ingresoTotal / total) * 100;

      const inicio = acumulado;

      acumulado += porcentaje;

      return `${colores[i % colores.length]} ${inicio}% ${acumulado}%`;
    });

    return `conic-gradient(${segmentos.join(', ')})`;
  }

  // COLOR DE CADA VETERINARIO
  colorVeterinario(indice: number): string {

    const colores = [
      '#1684ce',
      '#36a875',
      '#7658bd',
      '#0ca3aa',
      '#e6a23c',
      '#e46c87'
    ];

    return colores[indice % colores.length];
  }

  probarFecha(tipo: string): void {

    console.log('Evento detectado:', tipo);
    console.log('Fecha inicial:', this.inicio);
    console.log('Fecha final:', this.fin);
    console.log('Ejecutando consulta...');

    this.generarReporte();
  }
}
