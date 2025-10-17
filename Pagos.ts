type metpago = "tarjeta" | "efectivo" | "transferencia";
interface idpago {
  metodo: metpago;
  validar(): boolean;}
class PagoTarjeta implements idpago {
  metodo: metpago = "tarjeta";
  private _numero: string;
  private _cvv: string;

  constructor(numero: string, cvv: string) {
    this._numero = numero;
    this._cvv = cvv; }
  validar(): boolean {
    return this._numero.length === 16 && this._cvv.length === 3;  }
}
class pagotrans implements idpago {
  metodo: metpago = "transferencia";
  private _banco: string;
  private _cuenta: string;

  constructor(banco: string, cuenta: string) {
    this._banco = banco;
    this._cuenta = cuenta;
  }

  validar(): boolean {
    return this._banco !== "" && this._cuenta.length > 5;
  }
}
class pagoefec implements idpago {
  metodo: metpago = "efectivo";
  validar(): boolean {
    return true;
  }
}
class ProcesadorPagos {
  procesar(pago: idpago): void {
    if (pago.validar()) {
      console.log(`Pago válido con método: ${pago.metodo}`);
    } else {
      console.log(`Pago inválido (${pago.metodo})`);
    }
  }
}


const procesador = new ProcesadorPagos();
procesador.procesar(new PagoTarjeta("1234567890123456", "123"));
procesador.procesar(new pagotrans("Bancolombia", "123456"));
procesador.procesar(new pagoefec());
