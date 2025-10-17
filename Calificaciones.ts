type Categoria= "tarea" | "Quiz" | "exam";

interface calificacion {
  estudianid: number;
  materia: string;
  categoria: Categoria;
  nota: number;
}
class Calificacion implements calificacion {
  public estudianid: number;
  public materia: string;
  private _categoria: Categoria;
  private _nota: number;

  constructor(estudianteId: number, materia: string, categoria: Categoria, nota: number) {
    this.estudianid = estudianteId;
    this.materia = materia;
    this._categoria = categoria;
    this._nota = nota;
  }
  get categoria() {

    return this._categoria;
  }

  get nota() {
    return this._nota;
  }
}

class gestorcalificaciones {
  private calificaciones:Calificacion[] =  [];

  agregarcalificacion(c: Calificacion): void {
    this.calificaciones.push(c);
  }

  promedioPorCategoria(id: number): Record<Categoria, number> {
    const categorias: Record<Categoria, number[]> = {tarea: [],Quiz: [], exam: [] };

    this.calificaciones
      .filter(c => c.estudianid=== id)
      .forEach(c => categorias[c.categoria].push(c.nota));

    const promedio = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b) / arr.length : 0);

    return {
      tarea: promedio(categorias.tarea),
      Quiz: promedio(categorias.Quiz),
      exam: promedio(categorias.exam),
    };
  }
}


const gestornota = new gestorcalificaciones();
gestornota.agregarcalificacion(new Calificacion(1, "TS", "tarea", 5));
gestornota.agregarcalificacion(new Calificacion(1, "TS", "Quiz", 4));
gestornota.agregarcalificacion(new Calificacion(1, "TS", "exam", 3));
console.log("Promedios:", gestornota.promedioPorCategoria(1));
