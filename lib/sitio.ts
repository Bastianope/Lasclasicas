// Datos generales del sitio y utilidades de presentación.

export const NOMBRE_SITIO = "Las Clásicas";
export const EMAIL_CONTACTO = "contacto@lasclasicas.com";
export const FACEBOOK_URL = "https://www.facebook.com/lasclasicas.ar";

// Vercel define VERCEL_PROJECT_PRODUCTION_URL con el dominio de producción (lasclasicas.com).
export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === "production"
      ? "https://lasclasicas.com"
      : "http://localhost:3000");

// Nombre que se puede mostrar en público: nunca un email.
export function nombreVisible(nombre?: string | null): string | null {
  const n = (nombre ?? "").trim();
  if (!n || n.includes("@")) return null;
  return n;
}

// Pasa un celular argentino cargado "como se escribe acá" al formato internacional
// que pide WhatsApp: 549 + código de área sin 0 + número sin 15.
// Ej: "11 5314-9093", "011 15 5314-9093", "+54 11 5314 9093" → "5491153149093".
// Si no se reconoce el formato, se devuelven los dígitos tal cual.
export function normalizarWhatsApp(telefono: string | null | undefined): string {
  let d = (telefono ?? "").replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("00")) d = d.slice(2); // 0054...
  if (d.startsWith("549") && d.length === 13) return d;
  if (d.startsWith("54") && d.length === 12) return "549" + d.slice(2);
  if (d.startsWith("54") && d.length === 14) d = d.slice(2); // 54 + área + 15 + número
  if (d.startsWith("0")) d = d.slice(1);
  // Área (2 a 4 dígitos) + "15" + número: se quita el 15
  if (d.length === 12) {
    for (const area of [2, 3, 4]) {
      if (d.slice(area, area + 2) === "15") {
        d = d.slice(0, area) + d.slice(area + 2);
        break;
      }
    }
  }
  if (d.length === 10) return "549" + d;
  return d;
}

// Enlace wa.me a partir de un número cargado a mano.
export function enlaceWhatsApp(telefono: string | null | undefined, texto: string): string | null {
  const digitos = normalizarWhatsApp(telefono);
  if (digitos.length < 8) return null;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(texto)}`;
}

type AnuncioBasico = {
  titulo?: string | null;
  anio?: number | null;
  marcas?: { nombre?: string | null } | null;
  modelos?: { nombre?: string | null } | null;
};

// Título del anuncio con el año, sin repetirlo si ya figura.
export function tituloAnuncio(a: AnuncioBasico): string {
  const base =
    a.titulo?.trim() || [a.marcas?.nombre, a.modelos?.nombre].filter(Boolean).join(" ") || "Auto clásico";
  return a.anio && !base.includes(String(a.anio)) ? `${base} ${a.anio}` : base;
}

// Siglas para el avatar de un club: "(CAC)" -> CAC, "... 5C" -> 5C, "Club Fiat ..." -> F
export function siglasClub(nombre?: string | null): string {
  const n = (nombre ?? "").trim();
  const parentesis = n.match(/\(([^)]{2,5})\)/);
  if (parentesis) return parentesis[1];
  const ultima = n.split(/\s+/).pop() ?? "";
  if (/^[0-9A-Z]{2,4}$/.test(ultima)) return ultima;
  const sinClub = n.replace(/^club\s+(de\s+)?/i, "");
  return (sinClub[0] ?? "?").toUpperCase();
}

// "domingo, 29 de noviembre" -> "Domingo, 29 de noviembre" (CSS capitalize pondría "De")
export function primeraMayuscula(texto?: string | null): string {
  if (!texto) return "";
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function precioAnuncio(moneda?: string | null, precio?: number | string | null): string {
  if (precio === null || precio === undefined || precio === "") return "";
  return `${moneda ?? ""} ${Number(precio).toLocaleString("es-AR")}`.trim();
}

// Imagen de una publicación pasada por el optimizador de Vercel: liviana para WhatsApp y redes.
export function imagenParaCompartir(url: string): string {
  return `/_next/image?url=${encodeURIComponent(url)}&w=1200&q=75`;
}
