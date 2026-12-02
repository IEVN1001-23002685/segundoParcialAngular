import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { MaestrosUtl } from "./maestros";

export interface RespuestaMaestros {
    maestros: MaestrosUtl[];
    mensaje: string;
    exito: boolean;
}

export interface RespuestaOperacionMaestros {
    mensaje: string;
    exito: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class ProyectoapiService {
    constructor(private http: HttpClient) { }

    public getMaestros(): Observable<RespuestaMaestros> {
        return this.http.get<RespuestaMaestros>(
            'http://127.0.0.1:5000/api/maestros'
        );
    }

    public getMaestro(id: string): Observable <any> {
        return this.http.get<any>(`http://127.0.0.1:5000/maestros/${id}`)
    }
}