type catproducto = "alimentos" | "tecnología" | "papelería";

interface IProducto {
  readonly id: number;
  nombre: string;
  cantidad: number;
  categoria: catproducto;
}

class producto implements IProducto {
  private _id: number;
  public nombre: string;
  private _cantidad: number;
  private _categoria: catproducto;

  constructor(id: number, nombre: string, cantidad: number, categoria: catproducto) {
    this._id = id;
    this.nombre = nombre;
    this._cantidad = cantidad;
    this._categoria = categoria;
  }
  get id(): number {
    return this._id;  }

  set id(nuevoId: number) {
    this._id = nuevoId;
  }
  get cantidad(): number {
    return this._cantidad;}
  get categoria(): catproducto {
    return this._categoria;
  }
  tieneBajoStock(): boolean {
    if (this._categoria === "alimentos") return this._cantidad < 20;
    if (this._categoria === "tecnología") return this._cantidad < 5;
    return this._cantidad < 50;
  }
}
const p1 = new producto(1, "Manzanas", 15, "alimentos");
const p2 = new producto(2, "Laptop", 3, "tecnología");
console.log(`¿${p1.nombre}  poco stock? ${p1.tieneBajoStock()}`);
console.log(`¿${p2.nombre} alto stock? ${p2.tieneBajoStock()}`);
