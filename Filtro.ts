type Rol = "administrador" | "editora" | "visitante";

interface idusuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: Rol;
}
class usuario implements idusuario {
  public nombre: string;
  public edad: number;
  public activo: boolean;
  private _rol: Rol;

  constructor(nombre: string, edad: number, activo: boolean, rol: Rol) {
    this.nombre = nombre;
    this.edad = edad;
    this.activo = activo;
    this._rol = rol;
  }
  get rol() {
    return this._rol;
  }
}
class GestorUsuarios {
  private usuarios: usuario[] = [];

  agregarUsuario(u: usuario): void {
    this.usuarios.push(u);  }

  filtrarUsuariosValidos(): usuario[] {
    return this.usuarios.filter(u => u.edad >= 18 && u.activo && u.rol !== "visitante");  }
}
const gestorU = new GestorUsuarios();
gestorU.agregarUsuario(new usuario("Mariana", 20, true, "editora"));
gestorU.agregarUsuario(new usuario("Juan", 17, true, "administrador"));
gestorU.agregarUsuario(new usuario("Ana", 25, true, "visitante"));
console.log("Usuarios válidos:", gestorU.filtrarUsuariosValidos());
