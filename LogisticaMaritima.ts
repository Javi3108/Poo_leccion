import { EmpresaLogistica } from "./EmpresaLogistica";
import { Barco } from "./Barco";

export class LogisticaMaritima extends EmpresaLogistica {
    crearTransporte() { 
        return new Barco(); 
    }
}