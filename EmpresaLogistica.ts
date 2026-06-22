import { ITransporte } from "./Itransporte";

export abstract class EmpresaLogistica {
    abstract crearTransporte(): ITransporte;

    planificarEntrega(): void {
        const transporte = this.crearTransporte();
        transporte.entregar();
    }
}