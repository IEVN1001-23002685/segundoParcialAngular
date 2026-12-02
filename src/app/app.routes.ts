import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'formularios',
        children: [
            {
                path: 'usuarios',
                loadComponent: () =>
                    import('./formularios/usuarios/usuarios')
                        .then(c => c.Usuarios),
            },
            {
                path: 'zodiaco',
                loadComponent: () =>
                    import('./formularios/zodiaco/zodiaco')
                        .then(c => c.Zodiaco),
            },
            {
                path: 'lista-zodiaco',
                loadComponent: () =>
                    import('./formularios/lista-zodiaco/lista-zodiaco')
                        .then(c => c.ListaZodiaco),
            },
        ],
    },
    {
        path: 'escuela',
        children: [
            {
                path: 'lista-alumnos',
                loadComponent: () =>
                    import('./escuela/lista-alumnos/lista-alumnos')
                        .then(c => c.ListaAlumnos),
            },
        ],
    },
    {
        path: 'utl',
        children: [
            {
                path: 'alumnos',
                loadComponent: () =>
                    import('./utl/abcAlumnos/alumnos/alumnos')
                        .then(c => c.AlumnosComponent),
            },
            {
                path: 'agregar-alumno',
                loadComponent: () => import('./utl/abcAlumnos/agregar/agregar').then((c) => c.Agregar),
            },
            {
                path: 'editar-alumno',
                loadComponent: () => import('./utl/abcAlumnos/editar/editar').then((c) => c.Editar),
            },
            {
                path: 'eliminar-alumno',
                loadComponent: () => import('./utl/abcAlumnos/eliminar/eliminar').then((c) => c.Eliminar),
            }, 
            {
                path: 'maestros',
                loadComponent: () =>
                    import('./utl/abcMaestros/maestros/maestros')
                        .then(c => c.Maestros),
            },
            {
                path: 'agregar-maestro',
                loadComponent: () => import('./utl/abcMaestros/agregar/agregar').then((c) => c.Agregar)
            },
            {
                path: 'editar-maestro',
                loadComponent: () => import('./utl/abcMaestros/editar/editar').then((c) => c.Editar)
            },
            {
                path: 'eliminar-maestro',
                loadComponent: () => import('./utl/abcMaestros/eliminar/eliminar').then((c) => c.Eliminar)
            }
        ],
    },
    {
        path: '',
        redirectTo: 'formularios/usuarios',
        pathMatch: 'full',
    },
    {
        path: '**',
        redirectTo: 'formularios/usuarios',
    },
];
