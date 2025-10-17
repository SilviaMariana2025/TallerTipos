type tiptransaccion = "ingreso" | "egreso";

interface idtransaccion {
  monto: number;
  tipo: tiptransaccion;
  categoria: string;
}
class transaccion implements idtransaccion {
  private _monto: number;
  private _tipo: tiptransaccion;
  public categoria: string;
  constructor(monto: number, tipo: tiptransaccion, categoria: string) {
    this._monto = monto;
    this._tipo = tipo;
    this.categoria = categoria;
  }

  get monto(): number {
    return this._monto;
  }

  set monto(nuevoMonto: number) {
    console.log(`Cambiando monto a ${nuevoMonto}`);
    this._monto = nuevoMonto;
  }

  get tipo(): tiptransaccion {
    return this._tipo;
  }

  set tipo(nuevoTipo: tiptransaccion) {
    this._tipo = nuevoTipo;
  }}
class GestorTransacciones {
  private transacciones: transaccion[] = [];

  addtransaccion(t: transaccion): void {
    this.transacciones.push(t);
  }

  obtenerTotales(): { ingreso: number; egreso: number } {
    return this.transacciones.reduce(
      (acum, t) => {
        if (t.tipo === "ingreso") acum.ingreso += t.monto;
        else acum.egreso += t.monto;
        return acum;
      },
      { ingreso: 0, egreso: 0 }
    );
  }
}


const gestorT = new GestorTransacciones();
gestorT.addtransaccion(new transaccion(200000, "ingreso", "sueldo"));
gestorT.addtransaccion(new transaccion(150000, "ingreso", "extra"));
gestorT.addtransaccion(new transaccion(180000, "egreso", "comida"));
console.log(gestorT.obtenerTotales()); 
