
type estadotareaa = "pendiente" | "en_progreso" | "finalizada";

interface idtarea {
  readonly id: number;
  descripcion: string;
  completada: boolean;
  estado: estadotareaa;
}
class Tarea implements idtarea {
  public descripcion: string;
  private _id: number;
  protected _completada: boolean;
  private _estado: estadotareaa;

  constructor(id: number, descripcion: string, completada: boolean, estado: estadotareaa) {
    this._id = id;
    this.descripcion = descripcion;
    this._completada = completada;
    this._estado = estado;
  }





  
  get id(): number {
    return this._id;
  }

  set id(nuevoId: number) {
    this._id = nuevoId;
  }

  get completada(): boolean {
    return this._completada;
  }
  set completada(valor: boolean) {
    this._completada = valor;
  }
  get estado(): estadotareaa {
    return this._estado;
  }
  set estado(nuevoEstado: estadotareaa) {
    this._estado = nuevoEstado;
  }


  mostrarTarea(): string {
    return `Tarea #${this._id}: ${this.descripcion} (${this._estado}) - Completada: ${this._completada}`;
  }
}
const tarea = new Tarea(1, "Estudiar TypeScript", false, "pendiente");
console.log(tarea.mostrarTarea());
tarea.completada = true;
console.log(tarea.mostrarTarea());
