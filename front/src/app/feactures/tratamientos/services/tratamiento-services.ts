import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs/internal/Observable';
import { Tratamiento } from '../models/tratamiento';
  

@Injectable({
  providedIn: 'root'
})
export class TratamientoServices {
      private http = inject(HttpClient);
      private apiUrl = `${environment.apiUrl}/tratamientos`;

      obtenerPorConsulta(consultaId: number): Observable<Tratamiento[]> {

    return this.http.get<Tratamiento[]>(
      `${this.apiUrl}/consulta/${consultaId}`
    );

  }

}
