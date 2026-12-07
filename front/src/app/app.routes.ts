import { Routes } from '@angular/router';

// COMPONENTES PRINCIPALES
import { AccesoDenegadoComponent } from './core/pages/acceso-denegado/acceso-denegado';
import { Login } from './core/pages/login/login';

// GUARDS
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';

// LAYOUT PRINCIPAL
import { Navbar } from './core/components/navbar/navbar';

export const routes: Routes = [

  // LOGIN
  {
    path: 'login',
    component: Login
  },

  // ACCESO DENEGADO
  {
    path: 'acceso-denegado',
    component: AccesoDenegadoComponent
  },

  // SISTEMA PRINCIPAL
  {
    path: '',
    component: Navbar,
    canActivate: [authGuard],
    canActivateChild: [authGuard],

    children: [

      // RUTA INICIAL
      {
        path: '',
        redirectTo: 'mascotas',
        pathMatch: 'full'
      },

      // INICIO
      {
        path: 'inicio',
        loadComponent: () => import(
          './core/pages/inicio/inicio'
        ).then(m => m.Inicio),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // MASCOTAS
      {
        path: 'mascotas',
        loadComponent: () => import(
          './feactures/mascotas/pages/mascotas-list/mascotas-list'
        ).then(m => m.MascotasList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador', 'Usuario'] }
      },

      // PROPIETARIOS
      {
        path: 'propietarios',
        loadComponent: () => import(
          './feactures/propietarios/pages/propietarios-list/propietarios-list'
        ).then(m => m.PropietariosList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador', 'Usuario'] }
      },

      // VETERINARIOS
      {
        path: 'veterinarios',
        loadComponent: () => import(
          './feactures/veterinarios/pages/veterianarios-list/veterianarios-list'
        ).then(m => m.VeterinariosList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // CONSULTAS
      {
        path: 'consultas',
        loadComponent: () => import(
          './feactures/consultas/pages/consultas-list/consultas-list'
        ).then(m => m.ConsultasList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // NUEVA CONSULTA
      {
        path: 'consultas/nueva',
        loadComponent: () => import(
          './feactures/consultas/pages/consulta-form/consulta-form'
        ).then(m => m.ConsultaForm),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // USUARIOS
      {
        path: 'usuarios',
        loadComponent: () => import(
          './feactures/usuarios/pages/usuarios-list/usuarios-list'
        ).then(m => m.UsuariosList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // ADMINISTRACIÓN
      {
        path: 'administracion',
        loadComponent: () => import(
          './core/pages/administracion/administracion'
        ).then(m => m.Administracion),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // INGRESOS POR VETERINARIO
{
        path: 'reportes/ingresos-veterinarios',
        loadComponent: () => import(
          './feactures/reportes/pages/ingresos-veterinarios/ingresos-veterinarios'
        ).then(m => m.ReporteIngresos),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // AGENDA DIARIA
      {
        path: 'reportes/agenda',
        loadComponent: () => import(
          './feactures/reportes/pages/agenda-diaria/agenda-diaria'
        ).then(m => m.AgendaDiaria),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      },

      // REPORTES
      {
        path: 'reportes',
        pathMatch: 'full',
        loadComponent: () => import(
          './feactures/reportes/pages/reportes-list/reportes-list'
        ).then(m => m.ReportesList),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] }
      }

    ]
  },

  // RUTA NO ENCONTRADA
  {
    path: '**',
    redirectTo: 'login'
  }

];
