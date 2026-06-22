import { EmpresaLogistica } from "./EmpresaLogistica";
import { LogisticaTerrestre } from "./LogisticaTerrestre";
import { LogisticaMaritima } from "./LogisticaMaritima";

// 1. Instanciamos usando el tipo de la clase base EmpresaLogistica
const terrestre: EmpresaLogistica = new LogisticaTerrestre();
const maritima: EmpresaLogistica = new LogisticaMaritima();

// 2. Llamamos a planificarEntrega() en ambos objetos
// Esto demuestra el polimorfismo, ya que cada uno usará 
// su propio método crearTransporte() internamente.
terrestre.planificarEntrega();
maritima.planificarEntrega();