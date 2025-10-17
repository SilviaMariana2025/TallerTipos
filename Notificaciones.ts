type tipnotificacion = "email" | "telefono" | "whatsapp";

interface idnotificacion {
  tipo: tipnotificacion;
  enviar(): void;
}

class notifiemail implements idnotificacion {
  tipo: tipnotificacion = "email";
  private _destinatario: string;
  private _asunto: string;

  constructor(destinatario: string, asunto: string) {
    this._destinatario = destinatario;
    this._asunto = asunto;
  }

  get destinatario() {
    return this._destinatario;
  }

  set destinatario(nuevo: string) {
    this._destinatario = nuevo;
  }

  enviar(): void {
    console.log(`enviar email a ${this._destinatario}: ${this._asunto}`);
  }
}

class notifitelefono implements idnotificacion {
  tipo: tipnotificacion = "telefono";
  private _numero: string;
  private _mensaje: string;

  constructor(numero: string, mensaje: string) {
    this._numero = numero;
    this._mensaje = mensaje;
  }

  get numero() {
    return this._numero;
  }

  set numero(nuevo: string) {
    this._numero = nuevo;
  }

  enviar(): void {
    console.log(`📱 Enviando telefono a ${this._numero}: ${this._mensaje}`);
  }
}

class Notificacionwhatsapp implements idnotificacion {
  tipo: tipnotificacion = "whatsapp";
  private _dispositivoId: string;
  private _titulo: string;

  constructor(dispositivoId: string, titulo: string) {
    this._dispositivoId = dispositivoId;
    this._titulo = titulo;
  }

  get dispositivoId() {
    return this._dispositivoId;
  }

  set dispositivoId(nuevo: string) {
    this._dispositivoId = nuevo;
  }

  enviar(): void {
    console.log(`Enviando whatsapp a ${this._dispositivoId}: ${this._titulo}`);
  }
}


const email = new notifiemail("mari@gmail.com", "Marianahi!");
const telefono = new notifitelefono("3001234567", "Tu código es 1234");
const whatsapp = new Notificacionwhatsapp("dispo123", "Notificación recibida");

email.enviar();
telefono.enviar();
whatsapp.enviar();
