import { ITransporte } from "./Itransporte";
export class Camion implements ITransporte {
    entregar(): void {
        console.log("Camión cargado y listo para salir a carretera");
    }
}