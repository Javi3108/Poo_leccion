import { EmpresaLogistica } from "./EmpresaLogistica";
import { Camion } from "./Camion";
export class LogisticaTerrestre extends EmpresaLogistica {
    crearTransporte() { return new Camion(); }
}
