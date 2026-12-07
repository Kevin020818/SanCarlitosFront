import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reporte } from '../models/reporte';

@Injectable({
  providedIn: 'root'
})
export class ReporteService {

  private apiUrl = 'http://localhost:3000/api/reportes';

  constructor(private http: HttpClient) {}

  obtenerReporte(fechaInicio: string, fechaFin: string): Observable<Reporte[]> {

    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);

    return this.http.get<Reporte[]>(`${this.apiUrl}/veterinarios`, { params });
  }
}