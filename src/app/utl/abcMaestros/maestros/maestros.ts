import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MaestrosUtl } from '../maestros';
import { MaestrosFilterPipe } from '../maestros-filter-pipe';
import { ProyectoapiService } from '../proyectoapi.service';

@Component({
  imports: [FormsModule, ReactiveFormsModule, CommonModule, MaestrosFilterPipe],
  selector: 'app-maestros',
  styleUrl: './maestros.css',
  templateUrl: './maestros.html',
})
export class Maestros {
  imageWidth = 50;
  imageMargin = 2;
  muestraImg = true;
  maestroTitle!: string
  dataSource: any = {}

  maestrosIric: MaestrosUtl[] = []
  listFilter = '';
  cargando = false;
  error = '';

  constructor(public maestrosUtl: ProyectoapiService) { }
  ngOnInit(): void {

    this.cargarMaestros();
  }

  cargarMaestros(): void {
    this.cargando = true;
    this.error = '';

    this.maestrosUtl.getMaestros().subscribe({
      next: response => {
        this.dataSource = response
        this.maestrosIric = response.maestros ?? []
        this.cargando = false
      },
      error: error => console.error(error)
    })
  }
}
