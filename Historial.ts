type tipocambio = "nombre" | "correo" | "contraseña";
interface Idcambio {
  tipo: tipocambio;
  fecha: Date;
}

class cambio implements Idcambio {
  private _tipo: tipocambio;
  private _fecha: Date;

  constructor(tipo: tipocambio, fecha: Date) {
    this._tipo = tipo;
    this._fecha = fecha;
  }

  get tipo() {
    return this._tipo;
  }

  get fecha() {
    return this._fecha;
  }
}

class HistorialUsuario {
  private cambios: cambio[] = [];

  agcambio(cambio: cambio): void {
    this.cambios.push(cambio);
  }

  resumen(): Record<tipocambio, number> {
    const conteo: Record<tipocambio, number> = { nombre: 0, correo: 0, contraseña: 0 };
    this.cambios.forEach(c => conteo[c.tipo]++);
    return conteo;
  }
}


const historial = new HistorialUsuario();
historial.agcambio(new cambio("correo", new Date()));
historial.agcambio(new cambio("nombre", new Date()));
historial.agcambio(new cambio("correo", new Date()));
console.log("Resumen de cambios:", historial.resumen());
