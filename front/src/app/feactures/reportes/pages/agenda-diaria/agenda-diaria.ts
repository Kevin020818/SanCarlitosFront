
import { Component,OnInit,OnDestroy,ChangeDetectorRef,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Subject,switchMap,catchError,finalize,of,takeUntil,tap } from 'rxjs';

import { ReporteServices } from '../../services/reporte-services';

@Component({
  selector: 'app-agenda-diaria',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './agenda-diaria.html',
  styleUrl: './agenda-diaria.css'
})
export class AgendaDiaria implements OnInit, OnDestroy {

  // INYECCIÓN DE DEPENDENCIAS
  private reporteServices = inject(ReporteServices);
  private cdr = inject(ChangeDetectorRef);

  agenda: any = null;

  fecha = '';

  cargando = false;
  mensajeError = '';

  private fechaSeleccionada$ = new Subject<string>();
  private destruir$ = new Subject<void>();

  ngOnInit(): void {

    // ESTABLECER FECHA ACTUAL
    this.fecha = this.formatearFecha(new Date());

    this.fechaSeleccionada$
      .pipe(

        tap(() => {
          this.cargando = true;
          this.mensajeError = '';
          this.agenda = null;
        }),

        switchMap(fecha =>
          this.reporteServices
            .obtenerAgendaDiaria(fecha)
            .pipe(

              catchError(error => {

                console.error(
                  'Error al obtener agenda:',
                  error
                );

                this.mensajeError =
                  error.error?.mensaje ||
                  'No se pudo obtener la agenda diaria.';

                return of(null);
              }),

              finalize(() => {
                this.cargando = false;
                this.cdr.detectChanges();
              })
            )
        ),

        takeUntil(this.destruir$)

      )
      .subscribe(respuesta => {

        if (!respuesta) {
          this.agenda = null;
          this.cdr.detectChanges();
          return;
        }

        // FILTRAR VETERINARIOS CON CONSULTAS
        const veterinariosDelDia =
          (respuesta.veterinarios ?? []).filter(
            (v: any) => v.atenciones?.length > 0
          );

        // CALCULAR TOTALES
        let totalConsultas = 0;
        let importeTotal = 0;

        veterinariosDelDia.forEach((v: any) => {

          totalConsultas += v.atenciones.length;

          importeTotal += Number(v.importeTotal) || 0;

        });

        // ACTUALIZAR AGENDA
        this.agenda = {
          ...respuesta,

          veterinarios: veterinariosDelDia,

          cantidadVeterinarios: veterinariosDelDia.length,

          totalConsultas: totalConsultas,

          importeTotalConsultas: importeTotal
        };

        // FORZAR ACTUALIZACIÓN DE LA VISTA
        this.cdr.detectChanges();

        console.log('AGENDA: VISTA ACTUALIZADA');

      });

    // CARGAR AGENDA INICIAL AUTOMÁTICAMENTE
    this.obtenerAgenda();
  }

  // OBTENER AGENDA DIARIA
  obtenerAgenda(): void {

    if (!this.fecha) {
      this.mensajeError = 'Debe seleccionar una fecha.';
      this.agenda = null;
      this.cdr.detectChanges();
      return;
    }

    this.fechaSeleccionada$.next(this.fecha);
  }

  // DESTRUIR COMPONENTE
  ngOnDestroy(): void {

    this.destruir$.next();
    this.destruir$.complete();

    this.fechaSeleccionada$.complete();
  }

  // FORMATEAR FECHA
  private formatearFecha(fecha: Date): string {

    const anio = fecha.getFullYear();

    const mes = String(
      fecha.getMonth() + 1
    ).padStart(2, '0');

    const dia = String(
      fecha.getDate()
    ).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  }
}
