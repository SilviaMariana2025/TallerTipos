type tipocampo = "texto" | "numero" | "email";

interface idcampoformulario {
  nombre: string;
  tipo: tipocampo;
  valor: string | number;
}
class formulariocampo implements idcampoformulario{
  public nombre: string;
  private _tipo: tipocampo;
  private _valor: string | number;

  constructor(nombre: string, tipo: tipocampo, valor: string | number) {
    this.nombre = nombre;
    this._tipo = tipo;
    this._valor = valor;
  }
  get tipo() {
    return this._tipo;
  }
  set tipo(nuevoTipo: tipocampo) {
    this._tipo = nuevoTipo;
  }


  
  get valor() {
    return this._valor;
  }

  set valor(nuevoValor: string | number) {
    this._valor = nuevoValor;  }
  esValido(): boolean {
    if (this._tipo === "texto") return this._valor !== "";
    if (this._tipo === "numero") return !isNaN(Number(this._valor));
    if (this._tipo === "email") return String(this._valor).includes("@");
    return false;
  }
}

class formulario {
  private campos: formulariocampo[] = [];

  agregarcampo(campo: formulariocampo): void {
    this.campos.push(campo);
  }

  validarCampos(): string[] {
    return this.campos.filter(c => !c.esValido()).map(c => c.nombre);
  }
}

 
const form = new formulario();
form.agregarcampo(new formulariocampo("nombre", "texto", ""));
form.agregarcampo(new formulariocampo("edad", "numero", "hola"));
form.agregarcampo(new formulariocampo("correo", "email", "mariana.com"));
console.log("Campos inválidos:", form.validarCampos());
