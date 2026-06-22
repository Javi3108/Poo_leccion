import { ITransporte } from "./Itransporte";
export class Barco implements ITransporte {
    entregar(): void {
        console.log("Barco cargado y zarpando desde el puerto.");
    }
}