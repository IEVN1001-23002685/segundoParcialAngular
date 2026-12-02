import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AlumnosUtl } from '../alumnos';
import { AlumnosFilterPipe } from '../alumnos-filter-pipe';
import { ProyectoapiService } from '../proyectoapi.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, ReactiveFormsModule, CommonModule, AlumnosFilterPipe, RouterLink],
  selector: 'app-alumnos',
  styleUrl: './alumnos.css',
  templateUrl: './alumnos.html',
})

export class AlumnosComponent {
    imageWidth = 50;
    imageMargin = 2;
    muestraImg = true;
    alumnoTitle!: string;
    dataSource: any = {}

    alumnosIric: AlumnosUtl[] = [];
    listFilter = '';
    cargando = false;
    error = '';

    constructor(public alumnosUtl: ProyectoapiService) {}

    ngOnInit(): void {

        this.cargarAlumnos();
    }

    cargarAlumnos(): void {
        this.cargando = true;
        this.error = '';

        this.alumnosUtl.getAlumnos().subscribe({
            next: response => {
                this.dataSource = response;
                this.alumnosIric = response.alumnos ?? [];
                this.cargando = false;
            },
            error: error => console.error(error)
        });
    }
}


/* export class AlumnosComponent {
  imageWidth: number = 50
  imageMargin: number = 2
  muestraImg: boolean = true
  alumnoTitle!: string
  dataSource: any = []

  constructor(public alumnosUtl: ProyectoapiService) { }

  alumnosIric: AlumnosUtl[] = []

  ngOnInit(): void {
    this.alumnosUtl.getAlumnos().subscribe(
      {
        next: response => {
          this.dataSource = response
        }
      }
    )

    error: error => console.error(error);
  }
} */
