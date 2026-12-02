import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlumnosUtl } from "./alumnos";

export interface RespuestaAlumnos {
    alumnos: AlumnosUtl[];
    mensaje: string;
    exito: boolean;
}

export interface RespuestaOperacionAlumnos {
    mensaje: string;
    exito: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class ProyectoapiService {
    constructor(private http: HttpClient) { }

    public getAlumnos(): Observable<RespuestaAlumnos> {
        return this.http.get<RespuestaAlumnos>(
            'http://127.0.0.1:5000/api/alumnos'
        );
    }

    public getAlumno(mat: string): Observable<any> {
        console.log("matricula" + mat)
        return this.http.get<any>(`http://127.0.0.1:5000/alumnos/${mat}`)
    }

    agregarNuevoAlumno(datos: AlumnosUtl) {
        return this.http.post('http://127.0.0.1:5000/api/alumnos',
            datos)
    }

    modificarAlumno(mat: number, datos: AlumnosUtl) {
        return this.http.put('http://127.0.0.1:5000/api/alumnos' + mat, datos)
    }

    public EliminaAlumno(mat: number): Observable<AlumnosUtl> {
        return this.http.delete<AlumnosUtl>('http://127.0.0.1:5000/api/alumnos' + mat)
    }
}
