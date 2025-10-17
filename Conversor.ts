type unidad = "cm" | "m" | "km" | "in" | "ft";

class conversor {
  convertir(valor: number, desde: unidad, hacia: unidad): number {
    const factores: Record<unidad, number> = {
      cm: 0.01,
      m: 1,
      km: 1000,
      in: 0.0254,
      ft: 0.3048,};
    const enMetros = valor * factores[desde];
    const convertido = enMetros / factores[hacia];
    console.log(`${valor} ${desde} = ${convertido} ${hacia}`);
    return convertido;  }
}
const conv = new conversor();
conv.convertir(100, "cm", "m");
conv.convertir(1, "km", "ft");
