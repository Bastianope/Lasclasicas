// Contenido editorial del sitio: guías de modelos, guías prácticas y lugares míticos.
// Cada dato sale de las fuentes citadas al pie de cada artículo.

export type Cifra = { valor: string; etiqueta: string };
export type Hito = { anio: string; texto: string };
// Imagen con licencia libre: se muestra siempre con autor, licencia y fuente.
export type Imagen = {
  src: string;
  alt: string;
  pie: string;
  autor: string;
  // Etiqueta del crédito: "Foto" por defecto, "Plano" para los dibujos
  etiqueta?: string;
  licencia: string;
  licenciaUrl: string;
  fuenteUrl: string;
  // Dimensiones del original: reservan el espacio antes de que cargue la imagen
  ancho?: number;
  alto?: number;
};

// Ficha con enlace externo (alojamientos, servicios...)
export type Ficha = { nombre: string; zona: string; texto: string; enlace?: { url: string; texto: string } };

export type Seccion =
  | { tipo: "fichas"; titulo: string; fichas: Ficha[]; nota?: string }
  | { tipo: "texto"; titulo: string; parrafos: string[]; imagen?: Imagen }
  | { tipo: "lista"; titulo: string; items: string[]; imagen?: Imagen }
  | { tipo: "linea"; titulo: string; hitos: Hito[] }
  // fondoClaro: para dibujos con fondo transparente (planos), ilegibles sobre el tema oscuro
  | { tipo: "imagen"; titulo: string; imagen: Imagen; fondoClaro?: boolean };
export type Fuente = { titulo: string; url: string };

export type Articulo = {
  slug: string;
  titulo: string;
  kicker: string;
  resumen: string;
  descripcionSeo: string;
  // Título para Google (si no, se usa el título)
  tituloSeo?: string;
  cifras?: Cifra[];
  secciones: Seccion[];
  fuentes: Fuente[];
  aviso?: string;
  portada?: Imagen;
  // Guías de modelo: para mostrar los anuncios en venta de ese modelo
  modelo?: { marca: string; modelos: string[] };
  // Lugares: mapa de OpenStreetMap
  mapa?: { lat: number; lon: number; delta: number };
  // Lugares: provincia, para enlazar a los autos en venta de la zona
  provincia?: string;
};

export const GUIAS: Articulo[] = [
  {
    slug: "ford-falcon",
    titulo: "Ford Falcon",
    tituloSeo: "Ford Falcon argentino (1962–1991): modelos, versiones y guía de compra",
    kicker: "Guía de modelo · 1962–1991",
    resumen:
      "Fabricado durante casi treinta años en General Pacheco, el Falcon fue auto de familia, taxi, rural, pick-up y leyenda del Turismo Carretera.",
    descripcionSeo:
      "Ford Falcon argentino (1962–1991): historia, versiones Futura, Sprint, Rural y Ghia, motores y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1962–1991", etiqueta: "años de producción" },
      { valor: "494.209", etiqueta: "unidades fabricadas" },
      { valor: "General Pacheco", etiqueta: "planta de Ford Argentina" },
      { valor: "6 cilindros", etiqueta: "en línea, de 2,8 a 3,6 litros" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/6/62/Falcon_1970.jpg",
      alt: "Ford Falcon argentino de 1970",
      pie: "Ford Falcon argentino, restyling de 1970.",
      autor: "Pan32",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Falcon_1970.jpg",
      ancho: 640,
      alto: 480,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El Falcon llegó a la Argentina en 1962, derivado del Ford Falcon norteamericano de 1960. Mientras en Estados Unidos el modelo se renovaba, Ford Argentina lo siguió fabricando y actualizando: seis restyling entre 1963 y los años ochenta, hasta que la producción terminó en 1991.",
          "Su mecánica simple y robusta lo convirtió en el auto de trabajo y de familia por excelencia, y también en un protagonista del Turismo Carretera, donde todavía corre.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/AutoCl%C3%A1sica_2011._1962_Ford_Falcon_Deluxe_%28Argentina%29.jpg/1280px-AutoCl%C3%A1sica_2011._1962_Ford_Falcon_Deluxe_%28Argentina%29.jpg",
          alt: "Ford Falcon Deluxe de 1962 en AutoClásica 2011",
          pie: "Ford Falcon Deluxe de 1962, uno de los primeros fabricados en la Argentina, en AutoClásica 2011.",
          autor: "Beatrice Murch",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:AutoCl%C3%A1sica_2011._1962_Ford_Falcon_Deluxe_(Argentina).jpg",
          ancho: 1280,
          alto: 857,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones",
        items: [
          "Standard y De Luxe (1962): las primeras, solo sedán.",
          "Futura (1965): techo vinílico y butacas individuales. Con el último restyling pasó a llamarse Ghia.",
          "Rural (1967): la versión familiar.",
          "Sprint (1973): la deportiva, con el motor 221 SP.",
          "Ranchero (1973): la pick-up.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "170 (2,8 l, 6 cilindros): el motor original de 1962.",
          "187 (3,1 l): llegó con el Futura en 1965.",
          "188 (3,1 l) y 221 (3,6 l): desde 1970, los más difundidos.",
          "2,3 l de 4 cilindros (desde 1983) y diésel de 2,4 l (desde 1988), en los últimos años.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido en zócalos, piso, fondo del baúl y bajos de los guardabarros: es lo más caro de reparar.",
          "Tren delantero y dirección: bujes, rótulas y juego en la caja de dirección.",
          "Originalidad de las versiones buscadas (Sprint, Futura, Ghia): hay muchas réplicas. Compará los números de chasis y motor con los papeles.",
          "Documentación: título y cédula a nombre del vendedor, con números que coincidan con el auto.",
          "La mecánica de 6 cilindros es noble y los repuestos abundan: un motor cansado se resuelve más fácil que una carrocería podrida.",
        ],
      },
    ],
    fuentes: [{ titulo: "Wikipedia — Ford Falcon (Argentina)", url: "https://en.wikipedia.org/wiki/Ford_Falcon_(Argentina)" }],
    modelo: { marca: "Ford", modelos: ["Falcon", "Falcon Rural", "Falcon Sprint"] },
  },
  {
    slug: "ika-torino",
    titulo: "IKA Torino",
    tituloSeo: "IKA Torino (1966–1982): 380W, TS, ZX, la Misión Argentina y guía de compra",
    kicker: "Guía de modelo · 1966–1982",
    resumen:
      "Nacido en Córdoba sobre la base del Rambler American y retocado por Pininfarina, el Torino es el gran deportivo nacional: el auto de la «Misión Argentina» de Fangio en Nürburgring.",
    descripcionSeo:
      "IKA Torino (1966–1982): historia, la hazaña de las 84 Horas de Nürburgring, versiones 380W, TS, ZX y GS, motores y qué revisar antes de comprar.",
    cifras: [
      { valor: "1966–1982", etiqueta: "años de producción" },
      { valor: "99.792", etiqueta: "unidades fabricadas" },
      { valor: "Santa Isabel", etiqueta: "planta en Córdoba" },
      { valor: "334", etiqueta: "vueltas en las 84 Horas de Nürburgring (1969)" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/IKA_Torino_380_coupé.jpg/1280px-IKA_Torino_380_coupé.jpg",
      alt: "IKA Torino 380 coupé",
      pie: "IKA Torino 380 coupé (1966–1970).",
      autor: "Sergio Miller (recorte: Mr.choppers)",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:IKA_Torino_380_coup%C3%A9.jpg",
      ancho: 1280,
      alto: 766,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Industrias Kaiser Argentina (IKA) presentó el Torino el 30 de noviembre de 1966 en el Autódromo de Buenos Aires. Partía de dos Rambler American de 1965 enviados a Pininfarina, que rediseñó sus líneas. Se fabricó en Santa Isabel, Córdoba, primero por IKA y después por Renault Argentina, hasta comienzos de los años ochenta.",
          "Su leyenda nació en 1969 en el Marathon de la Route, las 84 Horas de Nürburgring. La «Misión Argentina», encabezada por Juan Manuel Fangio y con Oreste Berta en lo técnico, llevó tres Torino 380W preparados. El número 3, de Eduardo Copello, Alberto Rodríguez Larreta y Oscar Mauricio Franco, fue el que más vueltas completó (334), pero las penalizaciones le quitaron la victoria: un Torino terminó cuarto en la clasificación final.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/AutoCl%C3%A1sica_2026._IKA_Torino_380W_1967.jpg/1280px-AutoCl%C3%A1sica_2026._IKA_Torino_380W_1967.jpg",
          alt: "IKA Torino 380W de 1967 en AutoClásica 2026",
          pie: "IKA Torino 380W de 1967, en AutoClásica 2026.",
          autor: "Just a Man",
          licencia: "CC BY 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:AutoCl%C3%A1sica_2026._IKA_Torino_380W_1967.jpg",
          ancho: 1280,
          alto: 728,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones",
        items: [
          "300 y 380 (desde 1966): coupé y sedán; la «S» designa la de cuatro puertas.",
          "380W: la deportiva, con 176 CV, base de los autos de Nürburgring.",
          "TS, SE, GR, TSX y ZX: las versiones de los años setenta, con el motor Torino 233 de 7 bancadas.",
          "GS200: el primer auto argentino en superar los 200 km/h (203 km/h).",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Tornado de 6 cilindros en línea: 3,0 l (300) y 3,8 l (380), con 4 bancadas, de 120 a 185 CV.",
          "Torino 233 (3,8 l, 7 bancadas): de 170 a 215 CV según la versión.",
          "Caja ZF de 4 marchas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido en zócalos, piso, fondo del baúl y contornos de parabrisas y luneta.",
          "Originalidad: las versiones más cotizadas (380W, TS, ZX, GS) se copian mucho. Verificá números de chasis y motor, y pedí el historial.",
          "Motor: revisá temperatura, pérdidas de aceite y humo; el 7 bancadas tiene fama de ser el más robusto.",
          "Caja ZF: probá que entren todas las marchas sin ruidos.",
          "Antes de comprar una versión especial, averiguá qué piezas específicas le faltan: suelen ser las más difíciles de conseguir.",
        ],
      },
    ],
    fuentes: [{ titulo: "Wikipedia — IKA-Renault Torino", url: "https://en.wikipedia.org/wiki/IKA-Renault_Torino" }],
    modelo: { marca: "IKA", modelos: ["Torino", "Torino GS", "Torino TS", "Torino ZX"] },
  },
  {
    slug: "fiat-600",
    titulo: "Fiat 600",
    kicker: "Guía de modelo · 1960–1982",
    resumen:
      "El «Fitito» motorizó a la Argentina: chico, barato y gasolero, fue el primer auto de miles de familias. Se fabricó en Caseros durante 22 años.",
    descripcionSeo:
      "Fiat 600 argentino, el Fitito (1960–1982): historia, versiones y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1960–1982", etiqueta: "años de producción" },
      { valor: "+294.000", etiqueta: "unidades fabricadas en el país" },
      { valor: "Caseros", etiqueta: "planta de Fiat" },
      { valor: "Motor trasero", etiqueta: "de 4 cilindros" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Fiat_600_at_Schaffen-Diest.jpg/1280px-Fiat_600_at_Schaffen-Diest.jpg",
      alt: "Fiat 600 en un encuentro de clásicos",
      pie: "Fiat 600.",
      autor: "Charles01",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Fiat_600_at_Schaffen-Diest.jpg",
      ancho: 1280,
      alto: 915,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en el Salón de Ginebra de 1955, el Fiat 600 empezó a fabricarse en la Argentina en 1960, en la planta de Caseros, al amparo del régimen de promoción de la industria automotriz de esos años. La primera unidad nacional salió de la línea ese mismo año, pintada de gris claro.",
          "Hasta 1982 se fabricaron poco más de 294.000 unidades, y durante décadas fue el Fiat más vendido del país. Le dicen «Fitito», y también «Bolita» por sus formas redondeadas. Desde 2023 tiene su propio museo: el Museo del Fitito, en Tres de Febrero.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Fiat_600_S_1982_%28Sevel%29.jpg/1280px-Fiat_600_S_1982_%28Sevel%29.jpg",
          alt: "Fiat 600 S de 1982 fabricado por Sevel",
          pie: "Fiat 600 S de 1982, de la última etapa de Sevel.",
          autor: "Just a Man",
          licencia: "CC BY 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Fiat_600_S_1982_(Sevel).jpg",
          ancho: 1280,
          alto: 901,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones",
        items: ["600, 600 D, 600 E, 600 R y 600 S: veintidós años de evolución en motor y terminaciones."],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido en piso, zócalos y frente: con tantos años, la carrocería es lo primero que hay que mirar.",
          "Refrigeración: el motor y el radiador van atrás. Revisá que no recaliente en el tránsito.",
          "Tren delantero: la ballesta transversal y los bujes se gastan con los años.",
          "Originalidad: muchos fueron preparados o modificados; un 600 original y completo vale más.",
          "Los repuestos son abundantes y baratos: es uno de los clásicos más fáciles de mantener.",
        ],
      },
    ],
    fuentes: [
      {
        titulo: "El Cronista — El origen del Fitito (2024)",
        url: "https://www.cronista.com/apertura/empresas/el-origen-del-fitito-el-auto-de-culto-que-marco-un-record-y-enamoro-a-los-argentinos",
      },
    ],
    modelo: { marca: "Fiat", modelos: ["600"] },
  },
  {
    slug: "peugeot-504",
    titulo: "Peugeot 504",
    kicker: "Guía de modelo · 1969–1999",
    resumen:
      "Treinta años de producción y casi medio millón de unidades vendidas: el 504 fue el auto de las familias, de los taxis y de las rutas largas. Hoy es uno de los clásicos más buscados del país.",
    descripcionSeo:
      "Peugeot 504 argentino (1969–1999): historia, versiones, motores y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1969–1999", etiqueta: "años de producción en el país" },
      { valor: "Casi 500.000", etiqueta: "unidades vendidas en la Argentina" },
      { valor: "Berazategui", etiqueta: "y luego El Palomar (Sevel)" },
      { valor: "30 años", etiqueta: "en el mercado argentino" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/1978_Peugeot_504_Ti_Automatic_2.0_Front.jpg/1280px-1978_Peugeot_504_Ti_Automatic_2.0_Front.jpg",
      alt: "Peugeot 504 de 1978, vista frontal",
      pie: "Peugeot 504 Ti de 1978.",
      autor: "Vauxford",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1978_Peugeot_504_Ti_Automatic_2.0_Front.jpg",
      ancho: 1280,
      alto: 687,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en el Salón de París en septiembre de 1968, el 504 se lanzó en la Argentina en agosto de 1969. Lo fabricaba Safrar en la planta de Berazategui; desde 1981, ya con Sevel (la unión de Peugeot y Fiat en el país), la producción pasó a El Palomar.",
          "Se fabricó hasta diciembre de 1999. Las cifras de ventas varían según la fuente, entre 491.959 y 496.693 unidades, pero todas coinciden en que fue un récord para el mercado argentino del siglo XX. Su mejor año fue 1994, con casi 25.000 patentamientos.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/1973_Peugeot_504_XSE_1.8_%28front%29.jpg/1280px-1973_Peugeot_504_XSE_1.8_%28front%29.jpg",
          alt: "Peugeot 504 XSE 1.8 de 1973",
          pie: "Peugeot 504 XSE 1.8 de 1973.",
          autor: "Just a Man",
          licencia: "CC BY 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1973_Peugeot_504_XSE_1.8_(front).jpg",
          ancho: 1280,
          alto: 825,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "1969–1971: motor 1.6 de 76 CV y faros redondos.",
          "1972: motor 1.8 y los clásicos faros trapezoidales. El sedán de 1974 es el famoso «Yeyo».",
          "1973: serie X (XE, XL, XSE). 1976: serie 2000 (E, L, SE), con motor de 2 litros.",
          "TN (Turismo Nacional): motor de 1971 cm³ y 110 CV, con sus decoraciones celeste y blanca o naranja con franjas negras.",
          "1979: versiones S, con la SED diésel. 1981: llega la pick-up, que se hizo hasta 1999.",
          "1982: GR, con la primera caja de cinco marchas. 1988: SR y SRD. 1990: SRX, tope de gama con la cola rediseñada por Pininfarina.",
          "Motores: nafteros de 1.6, 1.8 y 2.0 litros, y el diésel Indenor 2.3.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido en zócalos, piso, pasarruedas y parte baja de las puertas: es lo primero que hay que mirar.",
          "Historial de GNC y de taxi: muchos 504 trabajaron durante años; un auto particular y original vale más.",
          "Diésel Indenor: escuchar el arranque en frío y controlar humo y pérdidas de aceite.",
          "Tren trasero, caja y diferencial: ruidos al acelerar o desacelerar indican desgaste.",
          "Originalidad: las versiones TN, SR y SRX, y los primeros de faros redondos, son las más buscadas por los coleccionistas.",
          "Repuestos: abundantes y accesibles, gracias a los treinta años de producción.",
        ],
      },
    ],
    fuentes: [
      { titulo: "La Nación — La historia de un ícono: el Peugeot 504 (2018)", url: "https://www.lanacion.com.ar/autos/al-volante/la-historia-icono-peugeot-504-nid2195265" },
      { titulo: "Autoweb — Hace 20 años se despedía el Peugeot 504 argentino (2019)", url: "https://www.autoweb.com.ar/?p=12886" },
    ],
    modelo: { marca: "Peugeot", modelos: ["504", "504 Pick Up", "504 Cabrio"] },
  },
  {
    slug: "bmw-serie-3-e30",
    titulo: "BMW Serie 3 E30",
    kicker: "Guía de modelo · 1982–1994",
    resumen:
      "Tracción trasera, seis en línea, líneas rectas y tamaño compacto: el E30 reúne todo lo que se le pide a un youngtimer alemán. Las versiones de cuatro cilindros siguen siendo accesibles; la M3 ya es un auto de colección.",
    descripcionSeo:
      "BMW Serie 3 E30 (1982–1994): historia, carrocerías, motores, la M3 y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1982–1994", etiqueta: "años de producción" },
      { valor: "2,34 millones", etiqueta: "unidades fabricadas" },
      { valor: "4", etiqueta: "carrocerías: coupé, sedán, cabrio y Touring" },
      { valor: "17.970", etiqueta: "M3 E30 fabricadas" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/BMW_E30_in_silver_(facelift),_front_left_2024-08-18.jpg/1280px-BMW_E30_in_silver_(facelift),_front_left_2024-08-18.jpg",
      alt: "BMW Serie 3 E30 plateado",
      pie: "BMW Serie 3 E30, segunda fase.",
      autor: "Johannes Maximilian (obra derivada: Mr.choppers)",
      licencia: "GFDL 1.2",
      licenciaUrl: "https://www.gnu.org/licenses/old-licenses/fdl-1.2.html",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_E30_in_silver_%28facelift%29%2C_front_left_2024-08-18.jpg",
      ancho: 1280,
      alto: 818,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El E30 reemplazó al E21 en 1982, primero como coupé de dos puertas. Después llegaron el sedán de cuatro puertas, el cabriolet (1986–1993) y la rural Touring (1987–1994). La 325iX sumó tracción integral, y el restyling de 1988 (paragolpes, ópticas traseras, interior) separa las «fase 1» de las «fase 2».",
          "Presentada en Fráncfort en 1985 y fabricada de 1986 a 1991, la M3 fue un auto de homologación para competir: cuatro cilindros S14 de 2,3 litros y 16 válvulas, entre 195 y 215 CV, y carrocería ensanchada. BMW pensaba hacer 5.000 y fabricó 17.970, de las que 786 fueron cabriolets. La Sport Evolution, de 2,5 litros y 238 CV, se limitó a 600 unidades.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/BMW_325i_Coupe_E30.JPG/1280px-BMW_325i_Coupe_E30.JPG",
          alt: "BMW 325i coupé (E30)",
          pie: "BMW 325i coupé (E30).",
          autor: "Bull-Doser",
          licencia: "Dominio público",
          licenciaUrl: "https://commons.wikimedia.org/wiki/File:BMW_325i_Coupe_E30.JPG",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_325i_Coupe_E30.JPG",
          ancho: 1280,
          alto: 897,
        },
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "M10, cuatro cilindros (316, primeros 318i): distribución por cadena, muy robusto.",
          "M40, cuatro cilindros (316i y 318i desde 1987–1988): correa de distribución; vigilar el árbol de levas.",
          "M42, cuatro cilindros 16 válvulas (318iS): el cuatro cilindros más deportivo, con un chasis muy equilibrado.",
          "M20, seis en línea (320i, 323i, 325i): el que le da su carácter al E30. La 325i, de unos 170 CV, es la más buscada.",
          "M21, diésel (324d y 324td): lentos pero durables.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Seis cilindros M20: correa y tensor cada 60.000 km o 5 años como máximo, con la bomba de agua. Sin factura reciente, hay que cambiarla antes de usar el auto: si se corta, daña el motor.",
          "Agua en el aceite en un M20: muchas veces es una tapa de cilindros fisurada debajo del árbol de levas, no solo la junta.",
          "Refrigeración: radiador, termostato y mangueras tienen que estar renovados; un depósito de expansión sucio es mala señal.",
          "Óxido: pasarruedas traseros (levantá la alfombra del baúl), zócalos y puntos de levante, batea de la batería, anclajes del tren trasero y marco del techo corredizo.",
          "Tren trasero: bujes del puente y de los brazos, resortes rotos, cazoletas delanteras que golpean en las curvas.",
          "Ex autos de drift: diferencial soldado, freno de mano hidráulico y piso trasero marcado.",
          "Cabriolet: abrir y cerrar la capota por completo; mecanismo y lona son caros.",
        ],
      },
    ],
    fuentes: [
      { titulo: "BMWBlog — BMW E30 3 Series: history and review (2025)", url: "https://www.bmwblog.com/2025/02/14/bmw-e30-3-series-history-review/" },
      { titulo: "Mecatechnic — Histoire de la BMW E30", url: "https://www.mecatechnic.com/fr-FR/blog/articles/histoire-bmw-e30" },
      { titulo: "Classics World — BMW E30 3 Series buyer's guide", url: "https://classicsworld.co.uk/guides/bmw-e30-3-series-buyers-guide/" },
      { titulo: "Youngtimer Garage — BMW Série 3 E30 (2026)", url: "https://youngtimer-garage.fr/dossiers/bmw-serie-3-e30-histoire-moteurs-achat" },
    ],
    modelo: { marca: "BMW", modelos: ["Serie 3 E30"] },
  },
  {
    slug: "bmw-serie-3-e46",
    titulo: "BMW Serie 3 E46",
    kicker: "Guía de modelo · 1998–2006",
    resumen:
      "La tracción trasera de referencia de principios de los 2000, hasta la M3 CSL. El E46 hace de puente entre usado y youngtimer, y sigue siendo accesible si se sabe qué revisar.",
    descripcionSeo:
      "BMW Serie 3 E46 (1998–2006): carrocerías, motores, M3 y M3 CSL, y los defectos conocidos que hay que revisar antes de comprar.",
    cifras: [
      { valor: "1998–2006", etiqueta: "años de producción" },
      { valor: "3,27 millones", etiqueta: "unidades, todas las carrocerías" },
      { valor: "343 CV", etiqueta: "de la M3 (seis en línea S54)" },
      { valor: "1.383", etiqueta: "M3 CSL fabricadas" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/BMW_E46_front_20080328.jpg/1280px-BMW_E46_front_20080328.jpg",
      alt: "BMW Serie 3 E46 sedán",
      pie: "BMW Serie 3 E46.",
      autor: "Rudolf Stricker",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_E46_front_20080328.jpg",
      ancho: 1280,
      alto: 797,
    },
    secciones: [
      {
        tipo: "lista",
        titulo: "Carrocerías",
        items: [
          "Sedán (diciembre de 1997 a mayo de 2005): 1.918.984 unidades.",
          "Touring (1999–2005): 428.061 unidades.",
          "Coupé (diciembre de 1998 a mayo de 2006): 443.264 unidades.",
          "Cabriolet (diciembre de 1999 a noviembre de 2006): 277.146 unidades.",
          "Compact (2000–2004): 199.430 unidades.",
          "Restyling en 2001 para el sedán, el Touring y el Compact, y en 2003 para el coupé y el cabrio. La M3 no tuvo restyling.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "320i: seis en línea de 2,0 litros (150 CV) y después de 2,2 litros (170 CV).",
          "325i y 330i: seis en línea M54 de 192 y 231 CV.",
          "320d y 330d: diésel de cuatro y seis cilindros, de 136 a 204 CV.",
          "M3: seis en línea S54 de 3,2 litros y 343 CV (2000–2006).",
          "M3 CSL (2003–2004): 360 CV, caja SMG, techo de carbono y llantas de 19 pulgadas. Solo 1.383 unidades: es la pieza de colección de la familia.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Fisuras en el piso donde se ancla el tren trasero: pasa en todas las carrocerías, sobre todo en M3, 330i y 328i. La reparación puede costar más que el auto: hacelo revisar en elevador antes de comprar.",
          "Refrigeración: depósito de expansión, bomba de agua con turbina plástica, radiador y termostato. Conviene cambiarlos en forma preventiva cada 100.000 a 120.000 km.",
          "VANOS de los seis cilindros: los retenes suelen pedir cambio hacia los 150.000 km.",
          "Seis cilindros M54: consumo de aceite, respiradero del cárter, bobinas y caudalímetro.",
          "320d: turbo, EGR, inyectores, volante bimasa y las mariposas de admisión, que en los de 150 CV pueden soltarse.",
          "Levantavidrios delanteros y módulo de confort (GM5).",
          "M3: cojinetes de biela del S54, tornillos del VANOS, bomba y embrague de la caja SMG.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Wikipedia — BMW 3 Series (E46)", url: "https://en.wikipedia.org/wiki/BMW_3_Series_(E46)" },
      { titulo: "BMWTuning — BMW E46 subframe cracks", url: "https://bmwtuning.co/bmw-e46-subframe-cracks/" },
      { titulo: "Turner Motorsport — E46 Buyer's Guide", url: "https://www.turnermotorsport.com/t-BMW_E46_Buyers_Guide" },
      { titulo: "PistonHeads — BMW M3 E46 used buying guide", url: "https://www.pistonheads.com/features/ph-buying-guides/bmw-m3-e46--ph-used-buying-guide/25931" },
      { titulo: "Youngtimer Garage — Guide d'achat BMW E38 et E46 (2026)", url: "https://youngtimer-garage.fr/dossiers/guide-achat-bmw-e38-e46" },
    ],
    modelo: { marca: "BMW", modelos: ["Serie 3 E46"] },
  },
  {
    slug: "mercedes-benz-w123",
    titulo: "Mercedes-Benz W123",
    kicker: "Guía de modelo · 1976–1986",
    resumen:
      "El Mercedes más exitoso de su época: casi 2,7 millones de unidades, taxis que pasaban el millón de kilómetros y un coupé 280 CE que hoy es uno de los clásicos alemanes más buscados.",
    descripcionSeo:
      "Mercedes-Benz W123 (1976–1986): sedán, coupé y rural, motores nafteros y diésel, y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1976–1986", etiqueta: "años de producción" },
      { valor: "2.696.915", etiqueta: "unidades fabricadas" },
      { valor: "99.884", etiqueta: "coupés C123" },
      { valor: "455.000", etiqueta: "240 D, la versión más vendida" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/1984_Mercedes-Benz_280E_Sedan_(cropped).jpg/1280px-1984_Mercedes-Benz_280E_Sedan_(cropped).jpg",
      alt: "Mercedes-Benz 280 E W123 de 1984",
      pie: "Mercedes-Benz 280 E (W123) de 1984.",
      autor: "Verdict09",
      licencia: "CC0 (dominio público)",
      licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1984_Mercedes-Benz_280E_Sedan_%28cropped%29.jpg",
      ancho: 1280,
      alto: 788,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado a fines de 1975, el W123 superó al W114 como el Mercedes más exitoso hasta entonces. La demanda era tal que en Alemania había esperas de nueve a doce meses y hasta un mercado negro de autos usados casi nuevos.",
          "Además del sedán (2.375.410 unidades), hubo coupé C123 (99.884), rural S123 (199.517) y limusina larga. En 1977, dos 280 E ganaron el primer y el segundo puesto del maratón Londres–Sídney. La serie de 1982 trajo ópticas rectangulares y dirección asistida de serie.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/1985_Mercedes-Benz_230_E_%28W123%29_sedan_%282015-07-03%29_01.jpg/1280px-1985_Mercedes-Benz_230_E_%28W123%29_sedan_%282015-07-03%29_01.jpg",
          alt: "Mercedes-Benz 230 E (W123) de 1985",
          pie: "Mercedes-Benz 230 E (W123) de 1985.",
          autor: "OSX",
          licencia: "Dominio público",
          licenciaUrl: "https://commons.wikimedia.org/wiki/File:1985_Mercedes-Benz_230_E_(W123)_sedan_(2015-07-03)_01.jpg",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1985_Mercedes-Benz_230_E_(W123)_sedan_(2015-07-03)_01.jpg",
          ancho: 1280,
          alto: 856,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "Nafteros: 200, 230, 230 E, 250, 280 y 280 E, con el coupé 280 CE como tope de gama.",
          "Diésel: 200 D, 220 D, 240 D y 300 D. Son los motores de su leyenda: muchos taxis superaron los 500.000 km.",
          "300 TD Turbodiesel (1979): presentado como el primer turbodiésel de un auto de pasajeros.",
          "Las más fabricadas: 240 D (455.000), 230 E (442.000) y 200 D (378.000).",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos y pasarruedas, sobre todo la cara interna de los traseros y la unión entre zócalo y pasarrueda; también parantes A y B, largueros y la canaleta del techo. El estado del piso define el valor del auto.",
          "Pintura: con un medidor de espesor se ve si el auto fue repintado.",
          "Tren delantero: rótulas gastadas que golpean al doblar o en los pozos.",
          "Nafteros 200 y 230: carburador con bomba de pique, membranas y chiclers gastados (tirones y arranque en frío difícil).",
          "Diésel 240 D y 300 D: inyectores a limpiar o cambiar cerca de los 100.000 km, y una prueba de compresión antes de comprar.",
          "Distribución por cadena: revisar estiramiento, tensor y patines.",
          "Aire acondicionado y cierre centralizado por vacío: después de 40 años, suelen necesitar atención.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Wikipedia — Mercedes-Benz W123", url: "https://ipfs.ssi.eecc.de/ipns/en.wikipedia-on-ipfs.org/wiki/Mercedes-Benz_W123" },
      { titulo: "Kfz-Meisterbetrieb Dietrich — Mercedes W123: häufige Probleme", url: "https://kfz-dietrich.com/blog/oldtimer-mercedes-w123-haeufige-probleme/" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["230 W123", "W123"] },
  },
  {
    slug: "mercedes-benz-w124",
    titulo: "Mercedes-Benz W124",
    kicker: "Guía de modelo · 1984–1997",
    resumen:
      "El último Mercedes «hecho como un tanque» para muchos, y el primero en llamarse Clase E. Sedán, rural, coupé y cabrio, con un 500 E desarrollado junto a Porsche.",
    descripcionSeo:
      "Mercedes-Benz W124 (1984–1997): carrocerías, el 500 E de Porsche, el cambio a Clase E y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1984–1997", etiqueta: "años de producción" },
      { valor: "2,2 millones", etiqueta: "unidades, todas las carrocerías" },
      { valor: "322 CV", etiqueta: "del 500 E, V8 de 5 litros" },
      { valor: "1993", etiqueta: "pasa a llamarse Clase E" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/1988_Mercedes-Benz_300d_Diesel_Automatic_3.0_Front.jpg/1280px-1988_Mercedes-Benz_300d_Diesel_Automatic_3.0_Front.jpg",
      alt: "Mercedes-Benz 300 D W124 de 1988",
      pie: "Mercedes-Benz 300 D (W124) de 1988.",
      autor: "Vauxford",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1988_Mercedes-Benz_300d_Diesel_Automatic_3.0_Front.jpg",
      ancho: 1280,
      alto: 556,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en noviembre de 1984 tras siete años de desarrollo, el W124 tuvo sedán, rural S124, coupé C124 y cabriolet A124, además de limusina y chasis para carrozar. En 1993 recibió un restyling de líneas más redondeadas y pasó a llamarse Clase E, con la letra delante del número.",
          "Para el 500 E, Mercedes primero le pidió el desarrollo a AMG, que no tenía capacidad para fabricar miles de unidades. Lo hizo Porsche: adaptó carrocería y chasis para alojar el V8 M119 de 5 litros, 32 válvulas y 322 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Nafteros de cuatro y seis cilindros en línea, de los 200 E a los 300 E y 320 E.",
          "V8 en los 400 E y 500 E (E 420 y E 500 desde 1993).",
          "Diésel de cuatro, cinco y seis cilindros, con y sin turbo: los 250 D y 300 D tienen la misma reputación de durabilidad que sus antecesores.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Puntos de levante: levantá las tapas plásticas de los zócalos; si la chapa se desarma, hay que soldar.",
          "Anclajes delanteros del tren trasero: se pican con los años y para repararlos hay que bajar el eje.",
          "Guardabarros delanteros: casi siempre tienen óxido. En la rural, revisar los marcos de las ventanillas traseras.",
          "Los autos hasta 1992 suelen resistir mejor el óxido; la pintura al agua de los últimos años es más delicada.",
          "Seis cilindros: pérdida de agua o agua en el aceite indican junta de tapa de cilindros (mirá la tapa de llenado de aceite).",
          "Motores de cuatro válvulas: el arnés de cables del motor se desarma con el tiempo y provoca fallas de encendido.",
          "Caja automática: cambios bruscos o a los tirones son mala señal.",
          "Probar aire acondicionado, techo corredizo y levantavidrios: varias reparaciones juntas suman mucho.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — El Mercedes-Benz W124 cumple 40 años (2024)", url: "https://noticias.autocosmos.com.ar/2024/12/25/leyendas-de-la-industria-el-mercedes-benz-w124-cumple-40-anos" },
      { titulo: "mobile.de — Mercedes E-Klasse W124: Kaufberatung", url: "https://www.mobile.de/magazin/artikel/mercedes-e-klasse-w124-1984-bis-1997-kaufberatung-40958" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["W124"] },
  },
  {
    slug: "peugeot-404",
    titulo: "Peugeot 404",
    kicker: "Guía de modelo · 1962–1980",
    resumen:
      "El sedán de diseño Pininfarina que consolidó a Peugeot en la Argentina. Robusto, sobrio y con un 404 S que fue la primera versión deportiva de un auto hecho en el país.",
    descripcionSeo:
      "Peugeot 404 argentino (1962–1980): historia, versiones (Grand Prix, 404 S, 404 D, pick-up) y motores.",
    cifras: [
      { valor: "1962–1980", etiqueta: "años de producción en el país" },
      { valor: "162.500", etiqueta: "unidades estimadas" },
      { valor: "Berazategui", etiqueta: "planta de IAFA y luego Safrar" },
      { valor: "185 km/h", etiqueta: "del 404 S, el deportivo" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/1969_Peugeot_404_sedan_(28295240103).jpg/1280px-1969_Peugeot_404_sedan_(28295240103).jpg",
      alt: "Peugeot 404 sedán de 1969",
      pie: "Peugeot 404 sedán de 1969.",
      autor: "Jeremy from Sydney, Australia",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1969_Peugeot_404_sedan_%2828295240103%29.jpg",
      ancho: 1280,
      alto: 853,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en Francia en 1960 con diseño de Pininfarina, el 404 se empezó a fabricar en la Argentina en 1962, en la planta de IAFA en Berazategui. Cuando la comercializadora DAPASA cerró en 1964, Safrar retomó la producción en 1965.",
          "El 404 argentino era casi idéntico al francés. Se fabricó hasta 1980, cuando Safrar pasó a formar parte de Sevel. Se estiman unas 162.500 unidades entre todas las variantes. El coupé y el cabriolet nunca se hicieron en el país.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "Sedán con motor 1.6 naftero: primero de 65 CV (tres bancadas) y después de 73 CV (cinco bancadas).",
          "404 S: 1.6 con doble Weber y 115 CV, con 185 km/h de velocidad máxima.",
          "Rural: desde 1963, con una vida corta en el país.",
          "404 D (1972): diésel 1.9 de 68 CV, con versiones pick-up y furgón.",
          "Grand Prix (años 70): palanca al piso, consola central, faros auxiliares en la parrilla y llantas nuevas.",
          "Caja de cambios con palanca al volante, salvo en algunas versiones.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos, piso, pasarruedas y parte baja de las puertas. Es lo primero a revisar en un auto de esta edad.",
          "Originalidad: confirmá la versión (404 S, Grand Prix, D) con los números de chasis y de motor, porque las más buscadas valen bastante más.",
          "Motor: diferenciá el de tres bancadas del de cinco, y escuchalo en frío.",
          "Diésel 404 D: humo, arranque en frío y pérdidas de aceite.",
          "Pick-up y furgón: muchos trabajaron toda su vida; revisá el chasis y la caja de carga.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — Autos clásicos de Argentina: Peugeot 404 (2025)", url: "https://noticias.autocosmos.com.ar/2025/02/20/autos-clasicos-de-argentina-peugeot-404" },
      { titulo: "Autoweb — Todos los Peugeot que se hicieron en la Argentina", url: "https://www.autoweb.com.ar/?p=12776" },
    ],
    modelo: { marca: "Peugeot", modelos: ["404"] },
  },
  {
    slug: "peugeot-505",
    titulo: "Peugeot 505",
    kicker: "Guía de modelo · 1981–1995",
    resumen:
      "El sucesor de lujo del 504: tracción trasera, rural de siete plazas y, al final de su vida, un SRi con suspensión trasera independiente y frenos a disco en las cuatro ruedas.",
    descripcionSeo:
      "Peugeot 505 argentino (1981–1995): historia, restylings, motores nafteros y turbodiésel, y qué revisar antes de comprar.",
    cifras: [
      { valor: "1981–1995", etiqueta: "años de producción en el país" },
      { valor: "91.500", etiqueta: "unidades argentinas" },
      { valor: "El Palomar", etiqueta: "planta de Sevel" },
      { valor: "130 CV", etiqueta: "del 2.2 de inyección multipunto" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Peugeot_505_SR_Automatique_(1979),_Dutch_licence_registration_71-ZL-PS_pic2.JPG/1280px-Peugeot_505_SR_Automatique_(1979),_Dutch_licence_registration_71-ZL-PS_pic2.JPG",
      alt: "Peugeot 505 SR de 1979",
      pie: "Peugeot 505 SR de 1979.",
      autor: "AlfvanBeem",
      licencia: "CC0 (dominio público)",
      licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Peugeot_505_SR_Automatique_%281979%29%2C_Dutch_licence_registration_71-ZL-PS_pic2.JPG",
      ancho: 1280,
      alto: 959,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Lanzado en Europa en 1979, el 505 se fabricó en la Argentina desde 1981, en la planta de Sevel en El Palomar, y hasta 1995: catorce años y 91.500 unidades. En el mundo superó el 1,3 millón de unidades.",
          "El restyling de 1986 cambió paragolpes, ópticas e interior, y trajo la rural Break de hasta siete plazas. Hubo un segundo restyling a comienzos de los 90, y el SRi de 1992 sumó suspensión trasera independiente y frenos a disco en las cuatro ruedas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Nafteros 2.0 de 96 y 100 CV.",
          "SR Injection: 2.0 de inyección y 113 CV.",
          "2.2 de inyección multipunto y 130 CV, el más potente.",
          "Turbodiésel 2.3 de 80 CV y 2.5 de 95 CV.",
          "Cajas manuales de cuatro o cinco marchas, o automática. Algunas rurales tuvieron tracción 4x4 hecha por Dangel.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos, piso, pasarruedas y la parte baja del portón de la rural.",
          "Tren trasero, caja y diferencial: ruidos al acelerar o al soltar el acelerador indican desgaste.",
          "Turbodiésel: humo, temperatura y estado del turbo.",
          "Interior y equipamiento: las versiones tope de gama tenían mucha electricidad; probá levantavidrios, cierre centralizado y aire acondicionado.",
          "Historial de GNC y de remís: un auto particular y original vale más.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — Autos clásicos de Argentina: Peugeot 505 (2024)", url: "https://noticias.autocosmos.com.ar/2024/10/17/autos-clasicos-de-argentina-peugeot-505" },
      { titulo: "Autoweb — A 40 años de la aparición del Peugeot 505 argentino", url: "https://www.autoweb.com.ar/?p=23775" },
    ],
    modelo: { marca: "Peugeot", modelos: ["505"] },
  },
  {
    slug: "renault-12",
    titulo: "Renault 12",
    kicker: "Guía de modelo · 1971–1994",
    resumen:
      "Más de 440.000 unidades y 23 años de producción en Córdoba: el Renault 12 fue el auto de miles de familias argentinas, y la Break, la rural de las vacaciones.",
    descripcionSeo:
      "Renault 12 argentino (1971–1994): historia, versiones (TL, TS, GTS, Break, Alpine), motores y qué revisar antes de comprar.",
    cifras: [
      { valor: "1971–1994", etiqueta: "años de producción en el país" },
      { valor: "+440.000", etiqueta: "unidades fabricadas" },
      { valor: "Santa Isabel", etiqueta: "planta de IKA-Renault en Córdoba" },
      { valor: "493", etiqueta: "R12 Alpine fabricados" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/R12TL.JPG/1280px-R12TL.JPG",
      alt: "Renault 12 TL",
      pie: "Renault 12 TL.",
      autor: "Snoopy1974",
      licencia: "Dominio público",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:R12TL.JPG",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:R12TL.JPG",
      ancho: 1280,
      alto: 853,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en Francia en 1969, el Renault 12 se lanzó en la Argentina en 1971, fabricado por IKA-Renault en Santa Isabel, Córdoba. La rural Break llegó en 1974.",
          "Se fabricó hasta 1994, con más de 440.000 unidades. En 1978 apareció el R12 Alpine, el primer Alpine hecho fuera de Francia: solo 493 unidades, hoy las más buscadas.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Renault_12-Tandil-abr2015.jpg/1280px-Renault_12-Tandil-abr2015.jpg",
          alt: "Renault 12 en Tandil",
          pie: "Un Renault 12 en Tandil, provincia de Buenos Aires.",
          autor: "Ezarate",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Renault_12-Tandil-abr2015.jpg",
          ancho: 1280,
          alto: 568,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "Primeros: motor 1.3 de 54 CV.",
          "TL (1976): 1.4 de 60 CV. TS (1976): 1.4 de 74 CV, con aire acondicionado opcional.",
          "GTS (1984): 1.4 de 77 CV.",
          "GTL (1990): primera caja de cinco marchas.",
          "Últimos años: motor 1.6 de 63 o 77 CV.",
          "Tracción delantera y caja manual de cuatro marchas hasta la llegada del GTL.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos, piso, torretas de suspensión, pasarruedas y el borde del baúl o del portón de la Break.",
          "Historial de GNC y de taxi: muy comunes en el R12. Uno particular y original vale más.",
          "Caja y homocinéticas: ruidos al doblar con el volante a fondo indican desgaste.",
          "Alpine: verificá los números y la originalidad con el club de la marca, porque hay muchas réplicas.",
          "Repuestos: abundantes y baratos, gracias a los 23 años de producción.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — Autos clásicos de Argentina: Renault 12 (2025)", url: "https://noticias.autocosmos.com.ar/2025/02/27/autos-clasicos-de-argentina-renault-12" },
      { titulo: "Autoweb — El Renault 12 argentino cumple 50 años (2021)", url: "https://www.autoweb.com.ar/?p=21835" },
    ],
    modelo: { marca: "Renault", modelos: ["12"] },
  },
  {
    slug: "renault-fuego",
    titulo: "Renault Fuego",
    kicker: "Guía de modelo · 1982–1992",
    resumen:
      "La coupé de los 80: rival del Taunus GT y del Sierra XR4, campeona de TC2000 con Traverso y Oreste Berta, y con una GTA Max final de 123 CV que hoy es una de las youngtimers argentinas más buscadas.",
    descripcionSeo:
      "Renault Fuego argentina (1982–1992): historia, versiones GTX, GTA y GTA Max, TC2000 y qué revisar antes de comprar una.",
    cifras: [
      { valor: "1982–1992", etiqueta: "años de producción en el país" },
      { valor: "19.952", etiqueta: "unidades fabricadas" },
      { valor: "Santa Isabel", etiqueta: "planta de Renault en Córdoba" },
      { valor: "123 CV", etiqueta: "de la GTA Max, la última versión" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Renault_Fuego_front_20080123.jpg/1280px-Renault_Fuego_front_20080123.jpg",
      alt: "Renault Fuego, vista frontal",
      pie: "Renault Fuego.",
      autor: "Rudolf Stricker",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Renault_Fuego_front_20080123.jpg",
      ancho: 1280,
      alto: 675,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentada en Europa en 1980, la Fuego llegó a la Argentina importada en 1981 y empezó a fabricarse al año siguiente en Santa Isabel. La última salió de la planta en septiembre de 1992, con 19.952 unidades.",
          "Debutó en el TC2000 en 1985 y ganó su primera carrera con Ernesto Bessone. Con Juan María Traverso y la preparación de Oreste Berta se convirtió en la coupé a vencer, y también fue campeona con Silvio Oltra y Miguel Ángel Guerra.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/1985_Renault_Fuego_%2815248575858%29.jpg/1280px-1985_Renault_Fuego_%2815248575858%29.jpg",
          alt: "Renault Fuego de 1985",
          pie: "Renault Fuego de 1985.",
          autor: "Riley from Christchurch, New Zealand",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1985_Renault_Fuego_(15248575858).jpg",
          ancho: 1280,
          alto: 960,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "GTX: motor 2.0 del Renault 18, llevado a 103 CV, con caja de cinco marchas; después se sumó una automática de tres.",
          "1987: motor 2.2 de 116 CV, para pelear con el Sierra XR4.",
          "GTA (fines de 1988): restyling estilo Alpine GTA, con paragolpes y molduras del color de la carrocería, llantas nuevas y apéndices aerodinámicos.",
          "GTA Max: la última evolución, con el 2.2 llevado a 123 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos, piso, pasarruedas y el marco de la gran luneta trasera, donde se junta agua.",
          "Interior: los plásticos y tapizados de época son difíciles de conseguir; un interior completo y sano suma mucho valor.",
          "Originalidad de la GTA Max: verificá números y detalles, porque es la versión que más se «copia».",
          "Motor 2.2: temperatura, pérdidas de aceite y estado de la distribución.",
          "Ex autos de competencia o muy modificados: revisá jaulas, soldaduras y el estado del tren delantero.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autoweb — La Renault Fuego festeja 40 años en la Argentina", url: "https://www.autoweb.com.ar/?p=30235" },
      { titulo: "Autotest — La increíble historia de la Renault Fuego GTA Max", url: "https://autotest.com.ar/noticias/increible-historia-renault-fuego-gta-max/" },
    ],
    modelo: { marca: "Renault", modelos: ["Fuego"] },
  },
  {
    slug: "citroen-3cv",
    titulo: "Citroën 2CV y 3CV",
    kicker: "Guía de modelo · 1960–1990",
    resumen:
      "El «Citroneta» y su versión argentina, el 3CV: un bicilíndrico refrigerado por aire, simple y querible, que se fabricó en el país durante tres décadas, primero por Citroën y después por IES.",
    descripcionSeo:
      "Citroën 2CV y 3CV argentinos (1960–1990): historia, versiones, motores de 425 y 602 cc, IES 3CV y qué revisar antes de comprar.",
    cifras: [
      { valor: "1960–1990", etiqueta: "años de producción en el país" },
      { valor: "170.590", etiqueta: "2CV y 3CV hechos por Citroën" },
      { valor: "602 cc", etiqueta: "motor del 3CV, de 28 a 32 CV" },
      { valor: "300", etiqueta: "pick-ups 2CV, exclusivas del país" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Citroen_2CV_1X7A7979.jpg/1280px-Citroen_2CV_1X7A7979.jpg",
      alt: "Citroën 2CV",
      pie: "Citroën 2CV.",
      autor: "Alexander Migl",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Citroen_2CV_1X7A7979.jpg",
      ancho: 1280,
      alto: 905,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Citroën empezó a fabricar el 2CV en la Argentina en 1960. En 1967 abrió su planta de Barracas, donde también se hicieron el Ami 8 y el Mehari. En 1969 llegó el 3CV, un nombre exclusivo del mercado argentino, con el motor más grande de 602 cc.",
          "Citroën fabricó 170.590 unidades de 2CV y 3CV hasta 1980, cuando cerró la fábrica. En 1983, IES retomó la producción con el IES 3CV y sus versiones América y Súper América, hasta 1990. No hay cifras oficiales de las unidades hechas por IES.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Citroen_3CV_en_Rosario_2018.jpg/1280px-Citroen_3CV_en_Rosario_2018.jpg",
          alt: "Citroën 3CV en Rosario",
          pie: "Un Citroën 3CV en Rosario, en 2018.",
          autor: "César Pérez",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Citroen_3CV_en_Rosario_2018.jpg",
          ancho: 1280,
          alto: 960,
        },
      },
      {
        tipo: "lista",
        titulo: "Versiones y motores",
        items: [
          "2CV: bicilíndrico opuesto de 425 cc refrigerado por aire, de 12 CV y después 14 y 18 CV. Desde 1966, con embrague centrífugo.",
          "3CV (1969): 602 cc, de 28 a 32 CV. En 1974 llegó el 3CV Prestige.",
          "Pick-up 2CV: exclusiva de la Argentina, con solo 300 unidades.",
          "IES 3CV, América y Súper América (1983–1990): mismo motor de 602 cc y 32 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Chasis: es la pieza clave. Revisá óxido en los largueros y el piso, y que no haya soldaduras improvisadas.",
          "Carrocería: zócalos, parte baja de las puertas y anclajes del techo de lona.",
          "Motor: muy simple, pero escuchá ruidos de bancada y revisá pérdidas de aceite.",
          "Frenos y suspensión: la suspensión interconectada tiene que trabajar pareja; los bujes gastados se notan en el andar.",
          "Pick-up y versiones IES: confirmá la originalidad, porque hay muchas transformaciones.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — Autos clásicos de Argentina: Citroën 2CV/3CV (2025)", url: "https://noticias.autocosmos.com.ar/2025/02/06/autos-clasicos-de-argentina-citroen-2cv3cv" },
      { titulo: "Wikipedia — Citroën Argentina", url: "https://en.wikipedia.org/wiki/Citro%C3%ABn_Argentina" },
    ],
    modelo: { marca: "Citroën", modelos: ["2CV", "3CV"] },
  },
  {
    slug: "mercedes-benz-sl-r107",
    titulo: "Mercedes-Benz SL R107",
    kicker: "Guía de modelo · 1971–1989",
    resumen:
      "Dieciocho años de producción y casi 240.000 unidades: el SL R107 es el roadster Mercedes por excelencia, con capota de lona, hardtop y motores de seis cilindros y V8.",
    descripcionSeo:
      "Mercedes-Benz SL R107 (1971–1989): versiones 280 a 560 SL, el coupé SLC, motores y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1971–1989", etiqueta: "años de producción" },
      { valor: "237.287", etiqueta: "SL R107 fabricados" },
      { valor: "62.888", etiqueta: "coupés SLC C107" },
      { valor: "66.298", etiqueta: "450 SL, el más vendido" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/1988_Mercedes_SL_280.jpg/1280px-1988_Mercedes_SL_280.jpg",
      alt: "Mercedes-Benz 280 SL R107 de 1988",
      pie: "Mercedes-Benz 280 SL (R107) de 1988.",
      autor: "Calreyn88",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1988_Mercedes_SL_280.jpg",
      ancho: 1280,
      alto: 756,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Lanzado en abril de 1971 como 350 SL, con diseño de Friedrich Geiger, el R107 se fabricó hasta 1989. A su lado se hizo el SLC C107, un coupé de techo fijo y distancia entre ejes más larga, que se dejó de producir en 1981.",
          "Con los años sumó ABS opcional (1980), hardtop de serie (1980), airbag de conductor opcional (1982) y, en 1985, un restyling con catalizador. El 560 SL de 1985 a 1989 fue pensado para los Estados Unidos.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Versiones",
        items: [
          "280 SL (1974–1985): seis en línea de 185 CV, 25.436 unidades.",
          "300 SL (1985–1989): seis en línea, 13.742 unidades.",
          "350 SL (1971–1980): V8 de 200 CV, 15.304 unidades.",
          "450 SL: V8 de 4,5 litros, el más fabricado, con 66.298 unidades.",
          "380 SL (1980–1985): 53.200 unidades. 420 SL (1985–1989): 2.148 unidades.",
          "500 SL (1980–1989): V8 de 240 CV, 11.812 unidades. 560 SL (1985–1989): 49.347 unidades.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: sobre los faros, travesaño del radiador, torpedo y caja de calefacción, zócalos, puntos de levante, detrás de los paragolpes, alrededor de las ópticas traseras y el hueco de la capota.",
          "Luces entre paneles y pintura: delatan choques o soldaduras mal hechas.",
          "V8: botadores ruidosos y juego en la cadena de distribución. Los anteriores a 1976, con inyección D-Jetronic, son más propensos a fallas.",
          "Radiador sin protección delantera: buscá golpes de piedras y señales de recalentamiento.",
          "Caja de dirección, amortiguador de dirección y bujes de suspensión gastados.",
          "Cierre centralizado por vacío con pérdidas, y toda la electricidad.",
          "Capota: luneta opaca, costuras y humedad en el habitáculo.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Hagerty UK — Buying guide: Mercedes-Benz SL R107", url: "https://hagerty.co.uk/articles/buying-guide-mercedes-benz-sl-r107-1971-1989" },
      { titulo: "mb107.com — Series 107 production", url: "https://mb107.com/specs/production.htm" },
      { titulo: "Classic Trader — Mercedes-Benz R107 buying guide", url: "https://www.classic-trader.com/en/magazine/mercedes-benz-r-107-buying-guide" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["SL R107"] },
  },
  {
    slug: "mercedes-benz-sl-r129",
    titulo: "Mercedes-Benz SL R129",
    kicker: "Guía de modelo · 1989–2001",
    resumen:
      "El SL de los 90: arco antivuelco que se despliega en 0,3 segundos, hardtop de serie y motores de seis cilindros, V8 y hasta un V12. Un clásico moderno que ya es youngtimer.",
    descripcionSeo:
      "Mercedes-Benz SL R129 (1989–2001): versiones 300 SL a 600 SL, seguridad, motores y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1989–2001", etiqueta: "años de producción" },
      { valor: "204.940", etiqueta: "unidades fabricadas" },
      { valor: "0,3 s", etiqueta: "para desplegar el arco antivuelco" },
      { valor: "394 CV", etiqueta: "del 600 SL V12" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Mercedes-Benz_SL_R129_.jpg/1280px-Mercedes-Benz_SL_R129_.jpg",
      alt: "Mercedes-Benz SL R129",
      pie: "Mercedes-Benz SL (R129).",
      autor: "IFCAR",
      licencia: "Dominio público",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_SL_R129_.jpg",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_SL_R129_.jpg",
      ancho: 1280,
      alto: 679,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en el Salón de Ginebra de 1989 sobre una plataforma acortada del W124, el R129 llevó la seguridad del roadster a otro nivel: un arco antivuelco que se despliega en 0,3 segundos cuando un sensor detecta un vuelco inminente.",
          "Tuvo hardtop de serie, ESP desde 1995 y airbags laterales desde 1996. En 1993 cambió la nomenclatura: los 300 SL y 500 SL pasaron a llamarse SL 320 y SL 500.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "300 SL: seis en línea M103 de 190 CV. 300 SL-24: M104 de 231 CV.",
          "SL 280 (193 CV) y SL 320 (231 CV) desde 1993, seis en línea M104. Desde 1998, V6 de 204 y 224 CV.",
          "500 SL / SL 500: V8 M119 de 320 a 326 CV, 79.827 unidades. Desde 1998, V8 M113 de 306 CV.",
          "600 SL: V12 M120 de 394 CV, 11.089 unidades.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: borde inferior de los guardabarros delanteros, pasarruedas, bordes de las puertas y de los guardabarros traseros. La corrosión puede romper los resortes delanteros.",
          "Capota: el módulo de control bajo el asiento trasero, los hidráulicos y la luneta.",
          "Arnés de cables biodegradable en los de 1993 a 1995: si no se cambió, hay que presupuestarlo.",
          "Seis cilindros M104: junta de tapa de cilindros y fallas de encendido. V12: pérdida de aceite por la tapa delantera.",
          "Caja automática de cinco marchas: agua que entra al módulo de control por el conector. Reparar es caro.",
          "Suspensión adaptativa ADS: esferas y válvulas gastadas, también caras.",
          "Rótulas, cazoletas, displays del tablero y falsos AMG.",
        ],
      },
    ],
    fuentes: [
      { titulo: "PistonHeads — Mercedes-Benz SL (R129) used buying guide", url: "https://www.pistonheads.com/news/ph-buying-guides/mercedes-benz-sl--r129----ph-used-buying-guide/41379" },
      { titulo: "Classic Trim Parts — Mercedes-Benz R129 facts and figures", url: "https://classictrimparts.com/blogs/mercedes-articles/mercedes-benz-r129-facts-and-figures" },
      { titulo: "MBCA — A future classic: the R129 SL model range", url: "https://mbca.org/buyers-guide/future-classic-r129-sl-model-range-1989-2002" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["SL R129"] },
  },
  {
    slug: "mercedes-benz-slk-r170",
    titulo: "Mercedes-Benz SLK R170",
    kicker: "Guía de modelo · 1996–2004",
    resumen:
      "El roadster que popularizó el techo rígido plegable: en unos 25 segundos pasa de coupé a descapotable. Más de 300.000 unidades, del SLK 200 al SLK 32 AMG.",
    descripcionSeo:
      "Mercedes-Benz SLK R170 (1996–2004): el techo Vario-roof, motores Kompressor, V6 y AMG, y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1996–2004", etiqueta: "años de producción" },
      { valor: "+300.000", etiqueta: "unidades fabricadas" },
      { valor: "~25 s", etiqueta: "para abrir o cerrar el techo" },
      { valor: "354 CV", etiqueta: "del SLK 32 AMG" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/SLK200K.jpg/1280px-SLK200K.jpg",
      alt: "Mercedes-Benz SLK 200 Kompressor R170",
      pie: "Mercedes-Benz SLK 200 Kompressor (R170).",
      autor: "Cars4u",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:SLK200K.jpg",
      ancho: 1280,
      alto: 960,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado como concepto en París en 1994 y como auto de serie en Turín en 1996, el SLK usó una plataforma acortada del Clase C W202. Su gran novedad fue el Vario-roof, un techo rígido de metal que se pliega dentro del baúl.",
          "El restyling de 2000 trajo el SLK 320 V6, y en 2001 llegó el SLK 32 AMG, con V6 sobrealimentado. Lo reemplazó el R171 en 2004.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "SLK 200: 136 CV.",
          "SLK 200 Kompressor: 192 CV al principio, en los mercados con impuestos altos, y 163 CV desde 2000.",
          "SLK 230 Kompressor: 193 CV.",
          "SLK 320 (desde 2000): V6 de 218 CV, con 33.416 unidades.",
          "SLK 32 AMG (desde 2001): V6 sobrealimentado de 354 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Techo: tiene que abrir y cerrar en unos 25 segundos; más de 30 indica una falla hidráulica. Revisá microinterruptores, cilindros, el color del líquido, el módulo de control y los burletes.",
          "Óxido: guardabarros delanteros, pasarruedas, zócalos, parantes del parabrisas, piso, subchasis trasero y anclajes de los resortes delanteros.",
          "Cuatro cilindros Kompressor: desgaste de la cadena de distribución y embrague del compresor. Pérdidas de aceite y bomba de agua.",
          "Caja automática: una falla de la placa de sensores la deja en modo de emergencia.",
          "Agua en el baúl: arruina la bomba de vacío del cierre centralizado y los relés.",
          "Amortiguador de dirección, bujes del subchasis y rótulas.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Classics World — Mercedes SLK R170 buyer's guide", url: "https://classicsworld.co.uk/guides/mercedes-slk-r170-buyers-guide/" },
      { titulo: "MercedesBlog — Buying advice Mercedes SLK R170", url: "https://mercedesblog.com/buying-advice-mercedes-slk-r170/" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["SLK R170"] },
  },
  {
    slug: "mercedes-benz-clk-w208",
    titulo: "Mercedes-Benz CLK W208",
    kicker: "Guía de modelo · 1997–2003",
    resumen:
      "El coupé y el cabrio de la familia Clase C, con la trompa de cuatro faros del Clase E. Del CLK 200 al CLK 55 AMG, hoy es uno de los youngtimers Mercedes más accesibles.",
    descripcionSeo:
      "Mercedes-Benz CLK W208 (1997–2003): coupé y cabriolet, motores Kompressor, V6, V8 y AMG, y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1997–2003", etiqueta: "años de producción" },
      { valor: "2", etiqueta: "carrocerías: coupé y cabriolet" },
      { valor: "Karmann", etiqueta: "armó los cabriolets en Osnabrück" },
      { valor: "347 CV", etiqueta: "del CLK 55 AMG" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Red_MB_C208_CLK_430_(US_spec_AMG_package)_fl,_Washington,_D.C._(20120715-DSC03683.dng).jpg/1280px-Red_MB_C208_CLK_430_(US_spec_AMG_package)_fl,_Washington,_D.C._(20120715-DSC03683.dng).jpg",
      alt: "Mercedes-Benz CLK 430 coupé rojo",
      pie: "Mercedes-Benz CLK 430 coupé (C208).",
      autor: "Matti Blume (MB-one)",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Red_MB_C208_CLK_430_%28US_spec_AMG_package%29_fl%2C_Washington%2C_D.C._%2820120715-DSC03683.dng%29.jpg",
      ancho: 1280,
      alto: 705,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El coupé C208 se fabricó de marzo de 1997 a 2002, sobre la base del Clase C W202. El cabriolet A208 llegó en junio de 1998 y se hizo hasta marzo de 2003, armado por Karmann en Osnabrück.",
          "No tuvo versiones diésel: todos sus motores son nafteros, de cuatro, seis y ocho cilindros.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "CLK 200: 136 CV. CLK 200 Kompressor: 163 CV desde 2000, y 192 CV en algunos mercados.",
          "CLK 230 Kompressor: 193 CV, y 197 CV desde 2000.",
          "CLK 320: V6 de 218 CV.",
          "CLK 430: V8 de 279 CV.",
          "CLK 55 AMG: V8 de 347 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: pasarruedas delanteros detrás de los guardabarros plásticos, parte baja de las puertas, zócalos en los puntos de levante y, en el cabrio, el hueco de la capota y el piso del baúl.",
          "Anclajes de los resortes delanteros: pueden picarse y romperse.",
          "Kompressor de cuatro cilindros: múltiple de escape fisurado, desgaste del compresor, junta de tapa y tensor de cadena (ruido al arrancar en frío).",
          "V6 y V8: mariposas de admisión que se rompen, pérdidas de aceite y caño de agua entre bancadas.",
          "Cabriolet: bomba y cilindros hidráulicos de la capota, burletes y lona fisurada en los pliegues.",
          "Electricidad: conectores del airbag, display del tablero, levantavidrios del conductor y xenón.",
          "Caja automática: confirmá que se cambió el aceite.",
        ],
      },
    ],
    fuentes: [
      { titulo: "StillRunningStrong — Mercedes-Benz CLK-Class (W208)", url: "https://stillrunningstrong.com/?p=1495" },
      { titulo: "AutoScout24 — Gebrauchtwagen-Kaufberater Mercedes-Benz CLK", url: "https://www.autoscout24.de/informieren/testberichte/mercedes-benz/model/gebrauchtwagen-kaufberater-mercedes-benz-clk/" },
    ],
    modelo: { marca: "Mercedes-Benz", modelos: ["CLK"] },
  },
  {
    slug: "bmw-serie-5-e34",
    titulo: "BMW Serie 5 E34",
    kicker: "Guía de modelo · 1988–1996",
    resumen:
      "Cerca de 1,3 millones de unidades, el primer V8 de un Serie 5 y una M5 de seis en línea hecha a mano: el E34 es la berlina de tracción trasera que muchos consideran la mejor de BMW.",
    descripcionSeo:
      "BMW Serie 5 E34 (1988–1996): sedán y Touring, motores de 518i a 540i, la M5 y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1988–1996", etiqueta: "años de producción" },
      { valor: "~1,3 millones", etiqueta: "unidades fabricadas" },
      { valor: "12.254", etiqueta: "M5 E34 fabricadas" },
      { valor: "340 CV", etiqueta: "de la M5 3.8" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/1989_BMW_525i_(E34)_sedan_(2015-11-13)_01.jpg/1280px-1989_BMW_525i_(E34)_sedan_(2015-11-13)_01.jpg",
      alt: "BMW 525i E34 de 1989",
      pie: "BMW 525i (E34) de 1989.",
      autor: "OSX",
      licencia: "Dominio público",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:1989_BMW_525i_%28E34%29_sedan_%282015-11-13%29_01.jpg",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1989_BMW_525i_%28E34%29_sedan_%282015-11-13%29_01.jpg",
      ancho: 1280,
      alto: 856,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado a fines de 1987, el E34 se vendió primero como sedán; la rural Touring llegó en 1991. Lo reemplazó el E39 en 1996.",
          "La M5 E34 se fabricó de 1988 a 1995, con 12.254 unidades. Usó un seis en línea S38 de 3,5 litros y 315 CV, y desde fines de 1991, de 3,8 litros y 340 CV. Desde 1994 tuvo caja de seis marchas de serie.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "518i: cuatro cilindros M40.",
          "520i y 525i: seis en línea M20, luego M50.",
          "530i y 535i: seis en línea, el 535i de 211 CV.",
          "540i: V8 de 286 CV, el primer V8 de un Serie 5.",
          "525tds: turbodiésel de seis cilindros. 525iX: tracción integral, muy escaso.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: zócalos (desagües del techo corredizo tapados), guardabarros delanteros, pasarruedas traseros, parte baja de las puertas, puntos de levante y la zona de la boca de carga.",
          "Refrigeración: radiador, bomba de agua y embrague del ventilador. Un recalentamiento daña la junta o fisura la tapa de cilindros.",
          "Distribución: correa cada 4 años en los M20 y M40. Un ruido al arrancar en frío indica tensor de cadena gastado. En el V8, el trabajo de cadena es caro.",
          "Suspensión: bujes de los brazos delanteros (vibración cerca de 80 km/h), bujes del eje trasero y nivelación automática con pérdidas.",
          "Caja de dirección: revisá que no tenga juego.",
          "M5: calibración de válvulas cada 25.000 km y bobinas en la 3.8. Muchos repuestos exclusivos son escasos.",
          "Interior: radiador de calefacción con pérdidas (alfombras mojadas), tablero y guías de los asientos.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Classics World — BMW 5 Series E34 buyer's guide", url: "https://classicsworld.co.uk/guides/bmw-5-series-e34-buyers-guide/" },
      { titulo: "PistonHeads — BMW M5 (E34) used buying guide", url: "https://www.pistonheads.com/news/ph-buying-guides/bmw-m5-e34--ph-used-buying-guide/38136" },
      { titulo: "Hagerty — BMW M5 E34", url: "https://www.hagerty.com/media/?p=5798" },
    ],
    modelo: { marca: "BMW", modelos: ["Serie 5 E34"] },
  },
  {
    slug: "bmw-serie-5-e39",
    titulo: "BMW Serie 5 E39",
    kicker: "Guía de modelo · 1995–2003",
    resumen:
      "Cerca de 1,5 millones de unidades y una M5 V8 de 400 CV: el E39 combina confort, buen manejo y motores diésel muy logrados. Es el Serie 5 que muchos todavía usan a diario.",
    descripcionSeo:
      "BMW Serie 5 E39 (1995–2003): sedán y Touring, motores nafteros y diésel, la M5 V8 y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1995–2003", etiqueta: "años de producción" },
      { valor: "~1,5 millones", etiqueta: "unidades fabricadas" },
      { valor: "20.482", etiqueta: "M5 E39 fabricadas" },
      { valor: "400 CV", etiqueta: "de la M5, V8 S62 de 5 litros" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/2000-2003_BMW_525i_(E39)_Executive_sedan_(2010-10-02)_01.jpg/1280px-2000-2003_BMW_525i_(E39)_Executive_sedan_(2010-10-02)_01.jpg",
      alt: "BMW 525i E39",
      pie: "BMW 525i (E39), después del restyling de 2000.",
      autor: "OSX",
      licencia: "Dominio público",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:2000-2003_BMW_525i_%28E39%29_Executive_sedan_%282010-10-02%29_01.jpg",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:2000-2003_BMW_525i_%28E39%29_Executive_sedan_%282010-10-02%29_01.jpg",
      ancho: 1280,
      alto: 585,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en el Salón de Fráncfort de 1995, el E39 se fabricó hasta 2003, como sedán y, desde 1996, como Touring. El restyling de junio de 2000 renovó ópticas e interior.",
          "La M5 E39 se fabricó en Dingolfing de octubre de 1998 a junio de 2003, con 20.482 unidades. Su V8 S62 de 5 litros y 400 CV la convirtió en una de las berlinas más rápidas de su época.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Seis en línea M52 y M54: los 523i y 528i pasaron a llamarse 525i y 530i en 2000. El 530i M54 tiene 231 CV.",
          "540i: V8 de 4,4 litros y 286 CV.",
          "Diésel: 520d (M47), 525d (M51) y 530d (M57, desde 1998).",
          "M5: V8 S62 de 5 litros y 400 CV, con caja manual de seis marchas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: bordes de los pasarruedas, zócalos traseros detrás de las tapas plásticas, boca de carga y puntos de levante.",
          "Refrigeración y junta de tapa de cilindros en los M52 y M54. Ruido de VANOS.",
          "Bujes del subchasis trasero, hacia los 160.000 km: saltos de la rueda trasera y un andar trasero flojo.",
          "Diésel: mariposas de admisión (desde 2001, conviene quitarlas), inyectores y turbo.",
          "Caja automática: pérdidas y funcionamiento del Steptronic. Una reparación completa es cara.",
          "Electricidad: píxeles del tablero, sensor del asiento del acompañante, cableado del baúl y regulación del xenón.",
          "Válvula de ralentí que se traba (ralentí irregular): casi siempre alcanza con limpiarla.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Classics World — BMW 5 Series E39 buyer's guide", url: "https://classicsworld.co.uk/guides/bmw-5-series-e39-buyers-guide/" },
      { titulo: "BMW Group Classic — BMW M5 (E39)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1569-1.bmw-m5-e39.html" },
    ],
    modelo: { marca: "BMW", modelos: ["Serie 5 E39"] },
  },
  {
    slug: "bmw-serie-8-e31",
    titulo: "BMW Serie 8 E31",
    kicker: "Guía de modelo · 1990–1999",
    resumen:
      "El gran coupé de BMW: el primer V12 de producción de la marca, el primero ofrecido con caja manual de seis marchas y un coeficiente aerodinámico de 0,29. Solo 30.621 unidades.",
    descripcionSeo:
      "BMW Serie 8 E31 (1990–1999): 850i, 850Ci, 850CSi y 840Ci, V12 y V8, y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1990–1999", etiqueta: "años de producción" },
      { valor: "30.621", etiqueta: "unidades fabricadas" },
      { valor: "1.510", etiqueta: "850CSi, el más escaso" },
      { valor: "0,29", etiqueta: "coeficiente aerodinámico" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/BMW_840_Ci_(7724204324)_(cropped).jpg/1280px-BMW_840_Ci_(7724204324)_(cropped).jpg",
      alt: "BMW 840Ci E31",
      pie: "BMW 840Ci (E31).",
      autor: "nakhon100",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_840_Ci_%287724204324%29_%28cropped%29.jpg",
      ancho: 1280,
      alto: 790,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en el Salón de Fráncfort de 1989, el E31 se fabricó de 1990 a 1999. Fue el primer BMW de producción con motor V12 y el primer V12 de serie ofrecido con caja manual de seis marchas, con acelerador electrónico y una línea muy aerodinámica.",
          "El 850CSi (1993–1996), con V12 de 5,6 litros, caja manual y dirección en las ruedas traseras, es hoy el más buscado. El 830i y la M8 de 629 CV quedaron en prototipos.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Versiones",
        items: [
          "850i: V12 de 5 litros y 300 CV, con 20.072 unidades.",
          "850Ci: V12 de 5,4 litros y 326 CV, con 1.218 unidades.",
          "850CSi: V12 de 5,6 litros y 380 CV, solo con caja manual, con 1.510 unidades.",
          "840Ci: V8 de 4 litros desde 1993 y de 4,4 litros desde 1996, ambos de 286 CV, con 7.803 unidades.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Refrigeración: bomba de agua, depósito de expansión plástico, radiador y ventilador. Un recalentamiento sale carísimo.",
          "Primeros V8 M60: cilindros con Nikasil, humo al arrancar y tensor de la cadena.",
          "Electricidad: display de matriz de puntos con píxeles muertos, faros escamoteables, levantavidrios y asientos.",
          "Bujes del eje trasero y de los brazos delanteros, todos caros.",
          "Óxido y filtraciones: borde del capó, techo corredizo, parte baja de las puertas, zócalos, puntos de levante y agua en el hueco de la rueda de auxilio.",
          "El paragolpes delantero plástico y las piezas del interior son escasos y caros.",
          "Cajas: sincronizados de la manual de seis marchas y cambios bruscos en las automáticas. El historial de service es indispensable.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Hagerty UK — BMW 8 Series buyer's guide", url: "https://www.hagerty.co.uk/articles/buyers-guide-bmw-8-series/" },
      { titulo: "Classic Trader — BMW E31 8 Series buying guide", url: "https://www.classic-trader.com/en/magazine/bmw-e31-8-series-buying-guide" },
    ],
    modelo: { marca: "BMW", modelos: ["Serie 8 E31"] },
  },
  {
    slug: "bmw-z3",
    titulo: "BMW Z3",
    kicker: "Guía de modelo · 1995–2002",
    resumen:
      "El roadster de James Bond en GoldenEye y el primer BMW fabricado fuera de Alemania. Casi 300.000 unidades, del 1.8 a las M Roadster y M Coupé.",
    descripcionSeo:
      "BMW Z3 (1995–2002): roadster y coupé, motores de cuatro y seis cilindros, M Roadster y M Coupé, y qué revisar antes de comprar uno.",
    cifras: [
      { valor: "1995–2002", etiqueta: "años de producción" },
      { valor: "297.087", etiqueta: "unidades fabricadas" },
      { valor: "Spartanburg", etiqueta: "Carolina del Sur, Estados Unidos" },
      { valor: "~18.000", etiqueta: "coupés, todos de seis cilindros" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/1999_BMW_Z3_2.3_roadster,_front_right,_08-24-2024.jpg/1280px-1999_BMW_Z3_2.3_roadster,_front_right,_08-24-2024.jpg",
      alt: "BMW Z3 roadster de 1999",
      pie: "BMW Z3 roadster de 1999.",
      autor: "MercurySable99",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1999_BMW_Z3_2.3_roadster%2C_front_right%2C_08-24-2024.jpg",
      ancho: 1280,
      alto: 946,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El Z3 se fabricó de septiembre de 1995 al 28 de junio de 2002 en Spartanburg, Carolina del Sur: el primer BMW hecho por completo fuera de Alemania. Ese mismo año apareció en GoldenEye, el primer auto no británico en una película oficial de 007.",
          "Al roadster se sumó en 1998 un coupé de techo fijo y portón trasero, del que se hicieron poco menos de 18.000 unidades, todas de seis cilindros.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Cuatro cilindros: 1.8 (115 CV) y 1.9 (140 CV, luego 118 CV).",
          "Seis en línea: 2.0 (150 CV), 2.2 (170 CV), 2.8 (193 CV) y 3.0 (231 CV).",
          "M Roadster y M Coupé: 321 CV en Europa y 240 CV en los Estados Unidos. En 2001–2002, el S54 de 325 CV; solo 168 M Coupé lo tuvieron.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Fisuras en el piso del baúl alrededor de los anclajes del diferencial: levantá la alfombra y escuchá si hay un crujido que empeora.",
          "Óxido: guardabarros abulonados, zócalos, parte delantera del piso, brazos traseros y parrillas.",
          "Refrigeración: junta de tapa de cilindros en los M44, M52 y M54, y codos plásticos frágiles en el M43.",
          "Los 2.8 anteriores a marzo de 1998 tienen block con Nikasil. Retenes del VANOS en los M52TU.",
          "Capota: burletes, cierres y la luneta plástica.",
          "Asientos que se mueven por guías gastadas (arreglo barato) y golpes en las cazoletas traseras.",
          "Pérdidas de aceite por la tapa de válvulas y el soporte del filtro. El 2.2 tiende a consumir aceite.",
        ],
      },
    ],
    fuentes: [
      { titulo: "BMWBlog — BMW Z3 30th anniversary retrospective (2025)", url: "https://www.bmwblog.com/2025/07/26/bmw-z3-30th-anniversary-retrospective/" },
      { titulo: "Classics World — BMW Z3 buyer's guide", url: "https://classicsworld.co.uk/guides/bmw-z3-buyers-guide" },
    ],
    modelo: { marca: "BMW", modelos: ["Z3"] },
  },
  {
    slug: "audi-tt-8n",
    titulo: "Audi TT 8N",
    kicker: "Guía de modelo · 1998–2006",
    resumen:
      "Un diseño Bauhaus que sigue sorprendiendo: el primer TT, coupé o roadster, con el 1.8 turbo y tracción quattro, y al final un VR6 con la primera caja DSG del mercado.",
    descripcionSeo:
      "Audi TT 8N (1998–2006): coupé y roadster, motores 1.8T y 3.2 VR6, quattro y DSG, y qué revisar antes de comprar uno.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2000_Audi_TT_Quattro_1.8_Front.jpg/1280px-2000_Audi_TT_Quattro_1.8_Front.jpg",
      alt: "Audi TT quattro 1.8 de 2000",
      pie: "Audi TT quattro 1.8 de 2000.",
      autor: "Vauxford",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:2000_Audi_TT_Quattro_1.8_Front.jpg",
      ancho: 1280,
      alto: 637,
    },
    cifras: [
      { valor: "1998–2006", etiqueta: "años de producción" },
      { valor: "Győr", etiqueta: "armado en Hungría" },
      { valor: "250 CV", etiqueta: "del 3.2 VR6" },
      { valor: "1.165", etiqueta: "TT quattro Sport fabricados" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El coupé llegó en 1998 y el roadster en 1999. Se armaba en Győr, Hungría, con las carrocerías hechas y pintadas en Ingolstadt. La producción europea terminó en 2005, con un último año modelo 2006.",
          "Los primeros autos, hasta comienzos de 2000, fueron llamados a revisión por inestabilidad a alta velocidad: se les sumaron resortes traseros más firmes, un ESP actualizado y el pequeño alerón trasero. Al comprar uno de esos años, conviene confirmar que se hizo.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "1.8 turbo de 150, 163, 180, 190 y 225 CV. El 150 CV (desde 2003) es solo de tracción delantera; el 225 CV lleva quattro de serie.",
          "3.2 VR6 de 250 CV, con quattro de serie y la caja DSG de seis marchas, que al principio solo se ofreció con este motor.",
          "TT quattro Sport (2005): 240 CV, solo coupé, 1.165 unidades.",
          "La tracción quattro del TT usa un acople Haldex.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "1.8 turbo: correa de distribución, tensor y bomba de agua (la original, de turbina plástica, es débil). Es un motor de interferencia: si se corta la correa, el daño es grande.",
          "Bobinas, termostato, caudalímetro y pérdidas de presión del turbo.",
          "Tablero: píxeles muertos y agujas que fallan, muy común en los anteriores a 2005.",
          "DSG: unidad mecatrónica. Haldex: bomba y módulo de control.",
          "Soporte de motor trasero («dog bone»). En el 3.2, desgaste del tensor de la cadena de distribución.",
          "Óxido en zócalos y pasarruedas, hidráulica de la capota en el roadster, y la revisión de estabilidad hecha en los primeros autos.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Garage Dreams — Ultimate Audi TT Mk1 8N buyer's guide", url: "https://garagedreams.net/buyers-guide/ultimate-audi-tt-mk1-8n-buyers-guide-history" },
      { titulo: "Audi — Der Audi TT: Ikone der Markengeschichte", url: "https://www.audi.com/de/medieninformationen/der-audi-tt-ikone-der-markengeschichte-16375" },
    ],
    modelo: { marca: "Audi", modelos: ["TT"] },
  },
  {
    slug: "audi-quattro",
    titulo: "Audi quattro",
    kicker: "Guía de modelo · 1980–1991",
    resumen:
      "El auto que llevó la tracción integral a los rallies y a la calle. El «Ur-quattro» ganó títulos mundiales con Mikkola y Mouton, y solo se fabricaron 11.452 unidades.",
    descripcionSeo:
      "Audi quattro «Ur-quattro» (1980–1991): motores de cinco cilindros turbo, historia en rally, Sport quattro y qué revisar antes de comprar uno.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/1985_Audi_Quattro.jpg/1280px-1985_Audi_Quattro.jpg",
      alt: "Audi quattro de 1985",
      pie: "Audi quattro de 1985.",
      autor: "Calreyn88",
      licencia: "CC0 (dominio público)",
      licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1985_Audi_Quattro.jpg",
      ancho: 1280,
      alto: 757,
    },
    cifras: [
      { valor: "1980–1991", etiqueta: "años de producción" },
      { valor: "11.452", etiqueta: "unidades fabricadas" },
      { valor: "5 cilindros", etiqueta: "turbo, de 2,1 y 2,2 litros" },
      { valor: "224", etiqueta: "Sport quattro de calle" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Presentado en 1980, el quattro llevó la tracción integral permanente a un coupé deportivo de calle. Se fabricó hasta la primavera de 1991, con 11.452 unidades.",
          "En los rallies cambió todo: debutó en Austria en 1980, Michèle Mouton ganó el Rally de San Remo de 1981 —la primera mujer en ganar una fecha del mundial— y Audi fue campeón de marcas en 1982 y 1984, con Hannu Mikkola campeón de pilotos en 1983. El Sport quattro de distancia entre ejes corta (1984) se hizo para homologar el auto de competición: 224 unidades de calle.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "WR (1980–1987): cinco cilindros turbo de 2.144 cm³ y 10 válvulas, unos 200 CV.",
          "MB (1987–1989): 2.226 cm³, 10 válvulas.",
          "RR (1989–1991): 2.226 cm³ y 20 válvulas, unos 220 CV. Es el más buscado.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido en zócalos, parte baja de las puertas y pasarruedas, sobre todo en los anteriores a 1985. El galvanizado desde 1985 no lo descarta. Buscá choques mal reparados y largueros torcidos.",
          "Turbo con humo (el MB es el más propenso), múltiple de escape fisurado y caños del radiador de aceite corroídos.",
          "Correa de distribución cada 5 años o 70.000 km.",
          "Acumulador de frenos y cálipers trabados. Los sensores del ABS ya no se fabrican.",
          "Sincronizados débiles, bloqueo del diferencial y subchasis trasero fisurado.",
          "Repuestos: guardabarros, molduras y motores de levantavidrios son escasos. Pérdidas por la costura del tanque de nafta.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Classics World — Audi quattro buyer's guide", url: "https://classicsworld.co.uk/guides/audi-quattro-buyers-guide/" },
      { titulo: "Hagerty — The Audi Ur-Quattro is a rare and revolutionary '80s classic", url: "https://hagerty.com/media/?p=310742" },
    ],
    modelo: { marca: "Audi", modelos: ["Quattro"] },
  },
  {
    slug: "audi-80-b3-b4",
    titulo: "Audi 80 B3 y B4",
    kicker: "Guía de modelo · 1986–1996",
    resumen:
      "La berlina que construyó la reputación de calidad de Audi: carrocería galvanizada, cinco cilindros y V6, y versiones coupé y cabriolet que hoy son youngtimers muy buscados.",
    descripcionSeo:
      "Audi 80 B3 y B4 (1986–1996), Audi Coupé y Cabriolet: motores, S2 y RS2, y qué revisar antes de comprar uno.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Audi80-1992.JPG/1280px-Audi80-1992.JPG",
      alt: "Audi 80 de 1992",
      pie: "Audi 80 de 1992.",
      autor: "Mikael Wall",
      licencia: "Dominio público",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:Audi80-1992.JPG",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Audi80-1992.JPG",
      ancho: 1280,
      alto: 806,
    },
    cifras: [
      { valor: "1986–1996", etiqueta: "años del Audi 80 B3 y B4" },
      { valor: "~71.350", etiqueta: "Audi Cabriolet fabricados" },
      { valor: "315 CV", etiqueta: "del RS2 Avant, hecho con Porsche" },
      { valor: "1991–2000", etiqueta: "años del Cabriolet" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "El Audi 80 B3 llegó a fines del verano europeo de 1986 y fue el primer 80 con carrocería galvanizada. El B4 (tipo 8C) lo siguió en septiembre de 1991, y el A4 lo reemplazó a mediados de los 90.",
          "Sobre la base del B3 se hicieron el Audi Coupé (1988–1996), con el S2 de cinco cilindros turbo de 1991, y el Audi Cabriolet (1991–2000), con unas 71.350 unidades. En 1994 y 1995, Porsche armó en Zuffenhausen el RS2 Avant: cinco cilindros turbo de 2,2 litros y 315 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "2.0 de cuatro cilindros, de 113 a 140 CV, con versión 16 válvulas desde 1992.",
          "2.3 de cinco cilindros y 10 válvulas, de 133 a 136 CV.",
          "V6 de 2,6 litros (150 CV) y 2,8 litros (174 CV).",
          "1.9 TDI de 90 CV. En el Cabriolet de 1995 fue presentado como el primer descapotable diésel de serie.",
          "S2 Coupé: cinco cilindros turbo de 20 válvulas, el mismo motor del quattro.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Reparaciones de choque hechas con chapas no galvanizadas: revisá pasarruedas, pisos y subchasis delantero.",
          "Cinco cilindros 2.3: el chavetero de la polea del cigüeñal puede romperse y dañar válvulas y pistones.",
          "TDI: cambio de líquido refrigerante cada 2 años (riesgo de junta) e inyectores.",
          "V6: desgaste del tren delantero y amortiguadores, bujes y soportes vencidos.",
          "B3: caja automática, electricidad del tablero y cerradura del portón.",
          "Cabriolet: estado de la capota y de su mecanismo. RS2: correa específica, bobinas, sincronizados y repuestos escasos.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Secret Classics — 30 years of Audi Cabriolet", url: "https://www.secret-classics.com/en/30-years-of-audi-cabriolet/" },
      { titulo: "PistonHeads — Audi RS2 used buying guide", url: "https://www.pistonheads.com/news/ph-buying-guides/audi-rs2-ph-used-buying-guide/45512" },
      { titulo: "Exchange and Mart — Audi Coupé review", url: "https://www.exchangeandmart.co.uk/reviews/audi/coupe/1989/207531" },
    ],
    modelo: { marca: "Audi", modelos: ["80", "80 Cabriolet", "90"] },
  },
  {
    slug: "audi-a4-b5",
    titulo: "Audi A4 B5",
    kicker: "Guía de modelo · 1994–2001",
    resumen:
      "El primer A4: berlina y Avant, motores de cuatro cilindros, V6 y TDI, el S4 biturbo y un RS4 Avant desarrollado con Cosworth. Uno de los youngtimers alemanes más accesibles.",
    descripcionSeo:
      "Audi A4 B5 (1994–2001): sedán y Avant, motores 1.8T, V6 y TDI, S4 y RS4, y qué revisar antes de comprar uno.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/1996_Audi_A4_SE_2.6_Front.jpg/1280px-1996_Audi_A4_SE_2.6_Front.jpg",
      alt: "Audi A4 2.6 de 1996",
      pie: "Audi A4 2.6 de 1996.",
      autor: "Vauxford",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1996_Audi_A4_SE_2.6_Front.jpg",
      ancho: 1280,
      alto: 832,
    },
    cifras: [
      { valor: "1994–2001", etiqueta: "años de producción" },
      { valor: "2", etiqueta: "carrocerías: sedán y Avant" },
      { valor: "6.030", etiqueta: "RS4 Avant fabricados" },
      { valor: "~375 CV", etiqueta: "del RS4, V6 biturbo" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Lanzado en noviembre de 1994 como sucesor del Audi 80, el A4 B5 tuvo sedán y, desde 1995–1996, la rural Avant. Recibió un restyling y se fabricó hasta 2001.",
          "El S4 biturbo llegó en 1997 con un V6 de 2,7 litros y unos 265 CV. El RS4, solo Avant, se hizo de mayo de 2000 a septiembre de 2001: 6.030 unidades, con culatas e internos de Cosworth, turbos más grandes y unos 375 CV.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Motores",
        items: [
          "Nafteros: 1.6 (101 CV), 1.8 de 20 válvulas (125 CV) y 1.8 turbo (150 CV).",
          "V6: 2.4 (165 CV), 2.6 (150 CV) y 2.8 de 30 válvulas (193 CV).",
          "Diésel: 1.9 TDI de 90 y 110 CV, 1.9 TDI de 115 CV desde fines de 1999, y 2.5 V6 TDI de 150 CV.",
          "S4 y RS4: V6 biturbo de 2,7 litros, con tracción quattro.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Brazos y bujes del tren delantero, y rótulas inferiores: un crujido adelante es la señal.",
          "1.8 y 1.8T: correa de distribución con tensor y la primera bomba de agua plástica.",
          "V6: consumo de aceite, y catalizadores que golpetean en el 2.6.",
          "TDI: inyectores y aceite con la norma correcta.",
          "Desagües tapados debajo del parabrisas que mojan las alfombras, y uniones de los caños de freno traseros.",
          "S4 y RS4: correa y bomba de agua más seguido, turbos, mangueras del intercooler y desgaste de árboles de levas.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Honest John Classics — Audi A4", url: "https://classics.honestjohn.co.uk/reviews/audi/audi-a4/" },
      { titulo: "Supercar Nostalgia — Audi B5 RS4", url: "https://supercarnostalgia.com/blog/audi-b5-rs4" },
      { titulo: "Classic Trader — Audi RS4 buying guide", url: "https://www.classic-trader.com/en/magazine/audi-rs4-buying-guide" },
    ],
    modelo: { marca: "Audi", modelos: ["A4"] },
  },
  {
    slug: "importar-auto-clasico",
    titulo: "Cómo importar un auto clásico a la Argentina",
    kicker: "Guía práctica · actualizada a diciembre de 2026",
    tituloSeo: "Importar un auto clásico a la Argentina en 2026: requisitos, costos, impuestos y trámite",
    resumen:
      "Importar un auto usado está prohibido en la Argentina, salvo para los autos de colección de más de 30 años y al menos USD 12.000. Requisitos, pasos, cuánto cuesta de verdad con ejemplos, qué vías no funcionan y las alternativas para argentinos que vuelven del exterior y para turistas.",
    descripcionSeo:
      "Guía completa para importar un auto clásico a la Argentina: requisitos (30 años, USD 12.000 FOB), trámite TAD y VUCEA, impuestos (35 % de arancel, IVA, tasa estadística), ejemplos de costo total, flete desde Europa y EE. UU., prohibición de venta por 2 años, régimen de turista y franquicia para argentinos que regresan.",
    cifras: [
      { valor: "30 años", etiqueta: "de antigüedad mínima" },
      { valor: "USD 12.000", etiqueta: "de valor FOB mínimo" },
      { valor: "≈ ×2", etiqueta: "costo final aproximado frente al precio en origen" },
      { valor: "2 años", etiqueta: "sin poder venderlo" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Container-port_in_Buenos_Aires.jpg/1280px-Container-port_in_Buenos_Aires.jpg",
      alt: "Contenedores en el puerto de Buenos Aires",
      pie: "Puerto de contenedores de Buenos Aires.",
      autor: "Dan DeLuca",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Container-port_in_Buenos_Aires.jpg",
      ancho: 1280,
      alto: 850,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "La excepción para los autos de colección",
        parrafos: [
          "El Decreto 110/99 prohíbe nacionalizar autos usados, con algunas excepciones. Una de ellas son los «modelos de colección» o de interés histórico, considerados parte del patrimonio cultural: tienen que tener al menos 30 años de antigüedad y un valor FOB (el precio del auto en el puerto de origen, antes de embarcar) de al menos USD 12.000.",
          "Durante años el trámite fue lento y exigía una tasación oficial. La Resolución 24/2025 reabrió y simplificó el régimen en febrero de 2025, la Resolución 300/2025 lo reorganizó y, desde diciembre de 2025, la autorización viaja a la Aduana en forma digital por la Ventanilla Única de Comercio Exterior (VUCEA).",
          "En 2026 entran los autos fabricados hasta 1996: cada año se suma una nueva generación de clásicos posibles.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Los pasos del trámite",
        items: [
          "1. Confirmá que el auto cumple: 30 años o más y un valor FOB de al menos USD 12.000, con la factura o el contrato de compra.",
          "2. Pedí la autorización de importación por la plataforma TAD (Trámites a Distancia), con el formulario de declaración jurada. La revisa la Dirección de Evaluación y Promoción Industrial, que tiene 10 días corridos para responder.",
          "3. Si falta algo, tenés 10 días hábiles para completarlo; si no, el trámite se da por desistido.",
          "4. La autorización se envía a la Aduana por VUCEA y vale 1 año desde que te la notifican: el auto tiene que llegar y despacharse en ese plazo.",
          "5. Un despachante de aduana hace la declaración y cita la autorización. El sistema controla que la autorización esté vigente y que coincidan el CUIT del importador y la posición arancelaria: un dato distinto bloquea el despacho. Revisá también que el número de chasis (VIN), la marca y el modelo sean idénticos en todos los papeles.",
          "6. Pagá los tributos de importación y retirá el auto del puerto.",
          "7. Inscribilo en el registro automotor: queda a nombre del comprador declarado en la Aduana. Los autos de colección no necesitan el Certificado de Seguridad Vehicular para recibir título, cédula y patentes.",
          "8. Para circular, hacé la Revisión Técnica Obligatoria (RTO) especial para clásicos.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Cuánto cuesta: los impuestos y gastos",
        items: [
          "Flete marítimo y seguro: se suman al precio del auto para formar el valor CIF, que es la base de los impuestos.",
          "Derecho de importación: 35 % del valor CIF para autos de fuera del Mercosur (Europa, Estados Unidos, Japón).",
          "Tasa de estadística: 3 % (según la operación).",
          "IVA: 21 %, que no se calcula sobre el precio del auto sino sobre la suma del valor CIF, el arancel y la tasa de estadística.",
          "Percepción de Ganancias: 11 % para un auto de uso particular, calculado sobre la suma del valor CIF, el arancel y la tasa de estadística. Según tu situación impositiva, puede tomarse a cuenta del impuesto. Puede sumarse una percepción de Ingresos Brutos: consultala con tu despachante.",
          "Despachante, gastos de puerto y logística local: del orden de USD 1.000 a 1.500 para un auto.",
          "Después: inscripción en el registro, patentes, RTO y seguro.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Ejemplos de costo total (orden de magnitud)",
        items: [
          "Auto de USD 15.000 en origen + USD 2.500 de flete y seguro (CIF USD 17.500): arancel ≈ USD 6.100, tasa ≈ USD 500, IVA ≈ USD 5.100, percepción de Ganancias ≈ USD 2.700, gastos ≈ USD 1.250. Total puesto en la Argentina: ≈ USD 33.000.",
          "Auto de USD 25.000 (CIF USD 27.500): arancel ≈ USD 9.600, tasa ≈ USD 800, IVA ≈ USD 8.000, percepción de Ganancias ≈ USD 4.200, gastos ≈ USD 1.250. Total: ≈ USD 51.500.",
          "Auto de USD 40.000 (CIF USD 42.500): arancel ≈ USD 14.900, tasa ≈ USD 1.300, IVA ≈ USD 12.300, percepción de Ganancias ≈ USD 6.500, gastos ≈ USD 1.250. Total: ≈ USD 78.500.",
          "Regla práctica: el auto termina costando entre 2 y 2,2 veces su precio en origen (proporcionalmente más cuanto más barato es, por el peso del flete y los gastos fijos). Solo conviene para modelos que en la Argentina valen bastante más que afuera, o para un auto que querés de verdad.",
          "Son estimaciones: pedile a tu despachante un presupuesto con el valor real de tu auto antes de comprar.",
        ],
      },
      {
        tipo: "lista",
        titulo: "El flete: desde dónde y cuánto",
        items: [
          "Desde Europa: la tarifa básica 2026 de la naviera ONE para un contenedor de 20 pies de Amberes o Hamburgo a Buenos Aires es de USD 2.000, sin recargos (combustible, terminal y otros). El viaje dura alrededor de un mes, según los transbordos.",
          "Desde Estados Unidos: las empresas especializadas anuncian entre USD 1.600 y 5.900 según el puerto y el método, sin los gastos en destino.",
          "RoRo (el auto sube rodando al barco) es más barato pero exige un auto que funcione y lo protege menos; el contenedor es mejor para un clásico valioso o que no arranca.",
          "Los puertos de llegada habituales son Buenos Aires y Zárate.",
          "Asegurá el auto durante el transporte por su valor real.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Lo que hay que saber antes de comprar",
        items: [
          "Prohibido vender: durante 2 años desde que el auto sale de la Aduana no se puede vender, ceder ni transferir, ni siquiera gratis. Por eso el régimen no sirve para comprar afuera y revender enseguida: el que importa tiene que ser el que se queda con el auto.",
          "Valor declarado: tiene que ser real y coherente con el mercado. Guardá la factura, las fotos y, si el auto fue restaurado, las facturas de los trabajos o una tasación.",
          "Ya no se exige la tasación oficial que pedía el régimen anterior.",
          "Una sola autorización por ítem de la declaración de importación.",
          "Registro: desde agosto de 2026, la DNRPA exige una verificación física en todos los casos para inscribir un auto en el registro de clásicos.",
          "Revisá el auto antes de pagar (o mandá a alguien de confianza): devolverlo después de importarlo es prácticamente imposible.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Lo que no funciona (y puede salir muy caro)",
        items: [
          "Triangular por otro país del Mercosur: el arancel 0 % del Mercosur solo vale para bienes que cumplen el régimen de origen, con un contenido regional mínimo. Un auto europeo que pasa por Uruguay o Paraguay sigue siendo europeo, y los países del bloque pueden mantener sus prohibiciones a los bienes usados.",
          "Usar el régimen de turista para dejar el auto en el país o prestárselo a un residente: es una infracción aduanera. La Aduana secuestró, por ejemplo, un Ford Mustang con patente estadounidense que había entrado como auto de turista, con una multa que no puede ser menor al 30 % de su valor.",
          "Declarar un domicilio falso para usar la franquicia de los argentinos que regresan: el beneficio exige volver a vivir en el país de verdad.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Otras vías legales",
        items: [
          "Argentinos que vuelven a vivir al país después de más de 2 años en el exterior: pueden traer un auto usado por persona mayor de 18 años, a su nombre desde al menos 3 meses antes del regreso definitivo, sin pagar tributos si su valor CIF es de hasta USD 15.000. Si vale más, paga impuestos por el total. No se puede vender ni transferir durante 2 años sin autorización de la Aduana, y el beneficio se puede usar una vez cada 7 años.",
          "Extranjeros que obtienen la residencia permanente: tienen el mismo beneficio de un auto usado por persona, exento hasta USD 15.000.",
          "Turistas extranjeros: pueden entrar con su propio auto con patente extranjera en admisión temporal, hasta 8 meses (prorrogables si Migraciones extiende la estadía), y tienen que sacarlo del país al final. Necesitan el título, la licencia y un seguro con cobertura en la Argentina.",
          "Argentinos que viven en el exterior desde hace más de 1 año: pueden entrar con su auto con patente extranjera hasta 90 días por año calendario, en viajes ocasionales y sin prórroga, con un certificado del consulado argentino y el cambio de domicilio en el DNI.",
        ],
      },
    ],
    aviso:
      "Esta guía resume la normativa vigente a diciembre de 2026 y no reemplaza el asesoramiento de un despachante de aduana. Los costos son estimaciones y las normas cambian: confirmá siempre los requisitos y pedí un presupuesto antes de comprar un auto en el exterior.",
    fuentes: [
      { titulo: "Boletín Oficial — Resolución 24/2025 (Secretaría de Industria y Comercio)", url: "https://www.boletinoficial.gob.ar/detalleAviso/primera/321822/20250225" },
      { titulo: "Boletín Oficial — Resolución 300/2025", url: "https://www.boletinoficial.gob.ar/detalleAviso/primera/329033/20250730" },
      { titulo: "Boletín Oficial — Resolución General ARCA 5796/2025", url: "https://www.boletinoficial.gob.ar/detalleAviso/primera/335540/20251204" },
      { titulo: "Boletín Oficial — Disposición DNRPA 161/2026", url: "https://www.boletinoficial.gob.ar/detalleAviso/primera/345438/20260805" },
      { titulo: "Aduana News — Simplifican el régimen para importar vehículos históricos (Res. 300/2025)", url: "https://aduananews.com/simplifican-el-regimen-para-importar-vehiculos-historicos-y-de-coleccion/" },
      { titulo: "Multabot — Importar un auto clásico: requisitos, autorización y restricción de venta", url: "https://multabot.com.ar/blog/importar-auto-clasico-decreto-110" },
      { titulo: "Parabrisas — ¿Cuánto cuesta importar un auto tras las nuevas medidas?", url: "https://parabrisas.perfil.com/noticias/novedades/a31-cuanto-cuesta-importar-un-auto-tras-las-nuevas-medidas.phtml" },
      { titulo: "El Economista — Todos los detalles sobre la importación de autos particulares", url: "https://eleconomista.com.ar/autos/todos-detalles-sobre-importacion-autos-particulares-n86278" },
      { titulo: "ARCA — Manual para importar vehículos automotores clásicos (VUCEA)", url: "https://www.afip.gob.ar/vuce/documentos/Manual-de-Usuarios-Externos-Vehiculos-Automotores-Clasicos.pdf" },
      { titulo: "InfoLEG — Resolución General 2281/2007: percepción de Ganancias en importaciones", url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/130000-134999/130808/texact.htm" },
      { titulo: "ARCA — Argentinos que retornan a residir al país", url: "https://arca.gob.ar/viajeros/ayuda/argentinos-retornan.asp" },
      { titulo: "ARCA — Entrada y salida de vehículos de turistas de otros países", url: "https://arca.gob.ar/viajeros/ayuda/otros-paises.asp" },
      { titulo: "Ámbito — La Aduana secuestró un Ford Mustang ingresado como auto de turista", url: "https://www.ambito.com/informacion-general/tenia-un-ford-mustang-y-dijo-que-era-turista-no-pagar-impuestos-se-lo-embargaron-n5715521" },
      { titulo: "Ocean Network Express — Tarifas Europa–América Latina 2026", url: "https://eua.one-line.com/sites/eua/files/tariff/2026-01/Europe%20to%20Latin%20America%20FAK%20Tariff%20template%20%28ONE%20Publication%29%20.pdf" },
    ],
  },
  {
    slug: "bioetanol-autos-clasicos",
    titulo: "Nafta con bioetanol y autos clásicos",
    kicker: "Guía práctica",
    tituloSeo: "Nafta con 12-15% de bioetanol en autos clásicos: qué cuidar",
    resumen:
      "Desde marzo de 2026, la nafta argentina puede llevar hasta 15% de bioetanol. Para un auto moderno casi no cambia nada, pero en un clásico a carburador conviene revisar mangueras, juntas y filtros, y guardarlo bien.",
    descripcionSeo:
      "Cómo afecta la nafta con 12 a 15% de bioetanol a los autos clásicos y a carburador: mangueras, juntas, corrosión, humedad y guardado. Qué revisar y cómo protegerlo.",
    cifras: [
      { valor: "12%", etiqueta: "de bioetanol en la práctica hasta 2026" },
      { valor: "Hasta 15%", etiqueta: "permitido desde marzo de 2026" },
      { valor: "~2,6%", etiqueta: "más pobre la mezcla con 10% de etanol" },
      { valor: "Antes de 2001", etiqueta: "los autos más expuestos" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Qué cambió",
        parrafos: [
          "La nafta argentina se mezcla con bioetanol por la Ley 27.640, y en la práctica el corte fue del 12%. La Resolución 79/2026 de la Secretaría de Energía, de marzo de 2026, subió el límite de oxígeno permitido para que las petroleras puedan llegar al 15% si lo deciden: no es obligatorio. Un proyecto de ley que lo haría obligatorio y habilitaría los autos «flex fuel» fue aprobado por el Senado y espera el tratamiento en Diputados.",
          "Según el INTA, para un motor moderno el cambio casi no se nota, salvo un consumo un poco mayor. Los autos con carburador, los más viejos y los que pasan mucho tiempo guardados son los que pueden tener problemas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Cómo afecta a un clásico",
        items: [
          "Mangueras, juntas y membranas de la bomba de nafta: el etanol las hincha y las ablanda, y después se secan y se agrietan.",
          "Corrosión: sobre todo entre metales distintos (zinc, bronce, acero) en el carburador y el tanque. Al evaporarse, la nafta puede dejar una mezcla de agua y etanol corrosiva.",
          "Humedad: el etanol absorbe agua. Con el tiempo, la mezcla puede separarse en el fondo del tanque.",
          "Mezcla más pobre: con 10% de etanol, la mezcla se empobrece cerca de un 2,6%. En un auto a carburador puede haber tironeos, huecos al acelerar o que se pare; a veces hay que enriquecer los chiclers. La inyección con sonda lambda lo corrige sola.",
          "Efecto limpiador: el etanol despega la suciedad vieja del tanque, que puede tapar filtros, chiclers y el carburador.",
          "Flotantes plásticos del carburador y tanques de fibra de vidrio: pueden dañarse. Conviene cambiarlos por piezas compatibles.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Cómo protegerlo",
        items: [
          "Cambiá las mangueras de nafta por mangueras aptas para etanol, de norma SAE J30 (la J30R14T1 es la de baja permeabilidad).",
          "Revisá el filtro de nafta más seguido, sobre todo en los primeros tanques con la mezcla nueva.",
          "Si el auto queda guardado mucho tiempo: no dejes el circuito a medio vaciar, vaciá las cubas del carburador y, si lo guardás con nafta, usá un estabilizador.",
          "Los aditivos anticorrosión ayudan, pero ninguno está probado para proteger todo el sistema: no reemplazan el cambio de mangueras y juntas.",
          "Arrancalo cada dos semanas o, mejor, salí a dar una vuelta.",
          "Si notás tironeos, pérdidas u olor a nafta, consultá a un mecánico que conozca autos a carburador.",
        ],
      },
    ],
    aviso: "Información general: el estado de cada auto es distinto. Ante cualquier duda, consultá a un mecánico especializado en clásicos.",
    fuentes: [
      { titulo: "Chequeado — El Gobierno autorizó un mayor uso de bioetanol: qué impacto tiene en los autos (2026)", url: "https://chequeado.com/el-explicador/ante-el-aumento-de-la-nafta-el-gobierno-autorizo-un-mayor-uso-de-bioetanol-que-impacto-tiene-la-medida-en-los-precios-y-en-los-autos/" },
      { titulo: "Parabrisas — Los cambios que autorizó el Gobierno en los combustibles (2026)", url: "https://parabrisas.perfil.com/noticias/novedades/a31-los-cambios-autorizo-gobierno-contener-subas-en-los-combustibles-nafta-autos.phtml" },
      { titulo: "Industrial Info — El Senado aprueba el proyecto de biocombustibles (2026)", url: "https://www.industrialinfo.com/news/article/el-senado-argentino-aprueba-un-proyecto-de-ley-para-aumentar-el-contenido-de-biocombustibles-en-la-g--362944" },
      { titulo: "FBHVC — Essential guide to fuels (2023)", url: "https://fbhvc.co.uk/storage/downloads/page/34/Essential%20Guide%20to%20Fuels%20v3%202023.pdf" },
      { titulo: "Hagerty UK — Don't suffer fuels (2025)", url: "https://www.hagerty.co.uk/articles/dont-suffer-fuels/" },
    ],
  },
  {
    slug: "maserati-biturbo",
    titulo: "Maserati Biturbo",
    kicker: "Guía de modelo · 1981–1994",
    resumen:
      "La Maserati del argentino Alejandro de Tomaso: un coupé compacto con V6 biturbo que abrió la marca a un público nuevo y dio origen a una familia de más de 37.000 autos, del Spyder Zagato al Karif.",
    descripcionSeo:
      "Maserati Biturbo (1981–1994): la historia de De Tomaso, el V6 biturbo, las variantes 222, 228, 430, Spyder y Karif, y qué revisar antes de comprar una.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/1985_Maserati_Biturbo_E,_front_left_(US).jpg/1280px-1985_Maserati_Biturbo_E,_front_left_(US).jpg",
      alt: "Maserati Biturbo E de 1985, vista delantera izquierda",
      pie: "Maserati Biturbo E de 1985.",
      autor: "Mr.choppers",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1985_Maserati_Biturbo_E,_front_left_(US).jpg",
      ancho: 1280,
      alto: 695,
    },
    cifras: [
      { valor: "1981–1994", etiqueta: "años de la familia Biturbo" },
      { valor: "+37.000", etiqueta: "autos fabricados" },
      { valor: "180 CV", etiqueta: "del primer V6 2.0 biturbo" },
      { valor: "3.076", etiqueta: "Spyder Zagato" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Una Maserati con acento argentino",
        parrafos: [
          "Alejandro de Tomaso nació en Buenos Aires en 1928. Se instaló en Italia a mediados de los años cincuenta, corrió dos Grandes Premios de Fórmula 1 y en 1959 fundó en Módena su propia marca, De Tomaso. En 1975 tomó el control de Maserati, que acababa de ser rescatada de la quiebra con ayuda del Estado italiano, y la dirigió hasta su venta a Fiat en 1993.",
          "La relación de Maserati con la Argentina venía de antes: Juan Manuel Fangio ganó su quinto título mundial en 1957 con una Maserati 250F. Ese año ganó en Buenos Aires y, sobre todo, en el Nürburgring, donde remontó 48 segundos después de una mala parada en boxes. Fue su última victoria en la Fórmula 1.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Maserati_250_F,_Bj._1957_(1977-08-14)_S%C3%BCdkehre.jpg",
          alt: "Maserati 250F de 1957 en la curva sur del Nürburgring",
          pie: "Una Maserati 250F de 1957 en el Nürburgring, en una exhibición de 1977.",
          autor: "Lothar Spurzem",
          licencia: "CC BY-SA 2.0 DE",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0/de/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_250_F,_Bj._1957_(1977-08-14)_S%C3%BCdkehre.jpg",
          ancho: 958,
          alto: 638,
        },
      },
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "La Biturbo se presentó el 14 de diciembre de 1981. La idea de De Tomaso era una Maserati más compacta y accesible, para competir con los coupés alemanes. El diseño es de Pierangelo Andreani; Marcello Gandini hizo los retoques de 1988 y 1991.",
          "El motor es un V6 a 90° de 2 litros con tres válvulas por cilindro y dos turbos IHI: 180 CV en la primera versión, con carburador. Llegaron después un 2.5 para la exportación (1983), la inyección electrónica Weber-Marelli (1986 en Italia), los 2.8 y, desde fines de 1988, las culatas de 24 válvulas.",
          "El coupé original se hizo hasta 1985, pero la familia siguió creciendo: berlinas 425 y 420, el coupé más grande 228, la berlina 430, los coupés 222 y 2.24v, el Racing y el Karif. Las sucesoras directas fueron la Ghibli II (1992) y el Shamal V8 (1990).",
        ],
      },
      {
        tipo: "lista",
        titulo: "La familia Biturbo",
        items: [
          "Biturbo coupé (1981–1985): unas 9.200 unidades.",
          "425 y 420 (1983–1989): berlinas de cuatro puertas, 2.5 y 2.0.",
          "Spyder (1984–1994): carrozado por Zagato sobre una distancia entre ejes acortada, 3.076 unidades.",
          "228 (1986–1992): coupé más grande y lujoso, V6 2.8, 469 unidades.",
          "430 (1987–1994): berlina 2.8, con 24 válvulas desde 1991.",
          "222 y 2.24v (1988–1994): coupés con los motores evolucionados.",
          "Karif (1988–1991): biplaza con el chasis corto del Spyder y el 2.8 biturbo, 221 unidades.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Maserati_Biturbo_Spyder_Zagato_at_the_100_Years_Maserati_show_at_Autoworld_Brussels.jpg/1280px-Maserati_Biturbo_Spyder_Zagato_at_the_100_Years_Maserati_show_at_Autoworld_Brussels.jpg",
          alt: "Maserati Biturbo Spyder Zagato en una exposición",
          pie: "Biturbo Spyder Zagato en la muestra de los 100 años de Maserati, en Autoworld Bruselas.",
          autor: "NearEMPTiness",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_Biturbo_Spyder_Zagato_at_the_100_Years_Maserati_show_at_Autoworld_Brussels.jpg",
          ancho: 1280,
          alto: 718,
        },
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Historial de mantenimiento: aceite cada 10.000 km como mucho y correa de distribución con fecha. Una Biturbo descuidada es la que hizo la mala fama del modelo.",
          "Presión de aceite en caliente (alrededor de 4 kg/cm²), humo azul en ralentí caliente y silbidos en los múltiples de escape, que se fisuran.",
          "Turbos: juego y pérdidas de aceite. Son caros de reparar.",
          "Óxido: zócalos, parantes de puertas, marcos de ventanillas, borde del capó y bandeja de la batería. La chapa no está galvanizada.",
          "Mezcla de aceite y agua, ventilador que arranca en ralentí prolongado y temperatura estable.",
          "Diferencial: pérdidas y ruido. Si el puente trasero hace ruido, mejor seguir buscando.",
          "Electricidad: conectores oxidados y caja de fusibles quemada cuando fallan los levantavidrios.",
          "Cárter bajo, que golpea con facilidad, y cilindro receptor de embrague.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "Los autos con inyección (desde 1986–1987) son más fáciles de mantener que los de carburador. El Spyder Zagato y el Karif son los más buscados; las berlinas 425 y 430 suelen ser la puerta de entrada más económica. Antes de comprar, conviene que la revise un taller que conozca la mecánica Maserati y confirmar la disponibilidad de repuestos en el país.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Maserati_Karif.jpg/1280px-Maserati_Karif.jpg",
          alt: "Maserati Karif",
          pie: "Maserati Karif, el biplaza de la familia.",
          autor: "Brian Snelson",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_Karif.jpg",
          ancho: 1280,
          alto: 815,
        },
      },
    ],
    fuentes: [
      { titulo: "Maserati — Biturbo (clásicos de la marca)", url: "https://www.maserati.com/gh/en/brand/maserati-classic-cars/biturbo-and-derivates/biturbo" },
      { titulo: "Autocar — Maserati Biturbo buying guide", url: "https://www.autocar.co.uk/node/113731" },
      { titulo: "Motor1 — Guide d'achat Maserati Biturbo", url: "https://fr.motor1.com/features/267185/guide-achat-maserati-biturbo/" },
      { titulo: "Wikipedia — Alejandro de Tomaso", url: "https://en.wikipedia.org/wiki/Alejandro_de_Tomaso" },
      { titulo: "Wikipedia — Gran Premio de Alemania 1957", url: "https://en.wikipedia.org/wiki/1957_German_Grand_Prix" },
    ],
    modelo: { marca: "Maserati", modelos: ["Biturbo", "425", "Biturbo Spyder", "228", "430", "222", "Karif"] },
  },
  {
    slug: "maserati-3200-gt-4200",
    titulo: "Maserati 3200 GT y Coupé/Spyder 4200",
    tituloSeo: "Maserati 3200 GT y 4200 (1998–2007): historia y guía de compra",
    kicker: "Guía de modelo · 1998–2007",
    resumen:
      "El coupé que relanzó Maserati con sus faros traseros en forma de bumerán, y sus sucesores 4200 con V8 atmosférico de 390 CV: grand tourisme italiano a un precio de usado muy razonable.",
    descripcionSeo:
      "Maserati 3200 GT (1998–2002) y Coupé, Spyder y GranSport 4200 (2001–2007): motores V8, caja Cambiocorsa, puntos débiles y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Maserati_3200_GT_registered_April_2002_3217cc.jpg/1280px-Maserati_3200_GT_registered_April_2002_3217cc.jpg",
      alt: "Maserati 3200 GT de 2002",
      pie: "Maserati 3200 GT de 2002.",
      autor: "Charles01",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_3200_GT_registered_April_2002_3217cc.jpg",
      ancho: 1280,
      alto: 694,
    },
    cifras: [
      { valor: "370 CV", etiqueta: "V8 3.2 biturbo del 3200 GT" },
      { valor: "4.795", etiqueta: "3200 GT fabricados" },
      { valor: "390 CV", etiqueta: "V8 4.2 atmosférico" },
      { valor: "13.423", etiqueta: "Coupé, Spyder y GranSport" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Tras la compra por Fiat en 1993, Maserati pasó a trabajar junto a Ferrari. El primer fruto fue el 3200 GT, presentado en el Salón de París de octubre de 1998: un coupé 2+2 diseñado por Giorgetto Giugiaro (Italdesign), con interior de Enrico Fumia. Sus faros traseros en bumerán, de LED, se volvieron su firma.",
          "El motor es un V8 de 3,2 litros con dos turbos y 370 CV, heredero del Shamal. Se fabricaron 4.795 unidades hasta 2002, con caja manual de seis marchas o automática de cuatro (GTA).",
          "Lo reemplazaron el Spyder (2001) y el Coupé (2002), conocidos como 4200: misma silueta, faros traseros convencionales y un V8 de 4,2 litros atmosférico de 390 CV, el F136 desarrollado con Ferrari. La caja podía ser manual o Cambiocorsa, una robotizada con levas en el volante. El GranSport (2004) subió a 400 CV con suspensión Skyhook de serie. La producción terminó en 2007.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Maserati_Coup%C3%A9_1X7A2558_(cropped).jpg/1280px-Maserati_Coup%C3%A9_1X7A2558_(cropped).jpg",
          alt: "Maserati Coupé 4200",
          pie: "Maserati Coupé 4200.",
          autor: "Alexander-93",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_Coup%C3%A9_1X7A2558_(cropped).jpg",
          ancho: 1280,
          alto: 755,
        },
      },
      {
        tipo: "lista",
        titulo: "Qué revisar en un 3200 GT",
        items: [
          "Juego axial del cigüeñal: si aparece, puede significar rehacer el motor.",
          "Cuerpo de mariposa electrónico, consumo de aceite y pérdidas de aceite y agua.",
          "Correa de distribución cada 3 años o 50.000 km, con fecha en el historial.",
          "Parrillas inferiores delanteras fisuradas y la campaña de revisión del subchasis de la dirección.",
          "Faros traseros de LED con sectores apagados: el repuesto es caro.",
          "Amortiguadores: los originales ya no se fabrican, hay que buscar alternativas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar en un Coupé o Spyder 4200",
        items: [
          "Cambiocorsa: desgaste del embrague, que se gasta rápido en uso urbano. Pedir el porcentaje de desgaste leído con diagnóstico.",
          "Distribución por cadena, más robusta que la del 3200 GT, pero con pérdidas frecuentes en las tapas de válvulas.",
          "Subchasis delantero, que puede oxidarse por dentro, y la campaña de revisión de los bulones de la cremallera.",
          "Amortiguadores Skyhook: no se consiguen nuevos.",
          "Llave maestra roja: es necesaria para programar llaves nuevas.",
          "Spyder: filtraciones y funcionamiento de la capota. En los primeros años (2002–2004), electrónica caprichosa.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Maserati_3200_GT_(2002)_interior.jpg/1280px-Maserati_3200_GT_(2002)_interior.jpg",
          alt: "Interior de un Maserati 3200 GT",
          pie: "Interior de un Maserati 3200 GT de 2002.",
          autor: "Magnus Bäck",
          licencia: "Dominio público",
          licenciaUrl: "https://creativecommons.org/publicdomain/mark/1.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_3200_GT_(2002)_interior.jpg",
          ancho: 1280,
          alto: 853,
        },
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "El 3200 GT tiene el diseño más puro y la rareza a su favor, pero su mecánica biturbo pide más cuidado. Los 4200 son más fáciles de vivir, sobre todo con caja manual, mucho más escasa que la Cambiocorsa. El GranSport es el más buscado. En todos los casos, un historial completo en un especialista vale más que unos kilómetros menos.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Wikipedia — Maserati 3200 GT", url: "https://en.wikipedia.org/wiki/Maserati_3200_GT" },
      { titulo: "Wikipedia — Maserati Coupé", url: "https://en.wikipedia.org/wiki/Maserati_Coup%C3%A9" },
      { titulo: "Classics World — Maserati 3200GT and 4200GT buyer's guide", url: "https://classicsworld.co.uk/guides/maserati-3200gt-4200gt-buyers-guide/" },
      { titulo: "Hagerty UK — The Maserati 4200, 25 years on", url: "https://www.hagerty.co.uk/articles/the-maserati-4200-25-years-on/" },
    ],
    modelo: { marca: "Maserati", modelos: ["3200 GT", "Coupé 4200", "Spyder 4200", "GranSport"] },
  },
  {
    slug: "peugeot-306",
    titulo: "Peugeot 306",
    tituloSeo: "Peugeot 306 y 306 S16 (1993–2002): historia y guía de compra",
    kicker: "Guía de modelo · 1993–2002",
    resumen:
      "El compacto que Peugeot fabricó en El Palomar y que dejó, entre sus versiones importadas, una de las mejores deportivas de los noventa: la 306 S16.",
    descripcionSeo:
      "Peugeot 306 (1993–2002): la producción argentina en El Palomar, motores y versiones, la deportiva 306 S16 de 150 a 167 CV y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Peugeot_306_S16_(9756087373).jpg/1280px-Peugeot_306_S16_(9756087373).jpg",
      alt: "Peugeot 306 S16 azul, vista delantera",
      pie: "Peugeot 306 S16.",
      autor: "FotoSleuth",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Peugeot_306_S16_(9756087373).jpg",
      ancho: 1280,
      alto: 772,
    },
    cifras: [
      { valor: "1996", etiqueta: "inicio de la producción en El Palomar" },
      { valor: "+50.000", etiqueta: "306 fabricados en Argentina" },
      { valor: "167 CV", etiqueta: "de la S16 con caja de seis marchas" },
      { valor: "≈26.000", etiqueta: "306 S16 fabricados en Francia" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Peugeot presentó el 306 en febrero de 1993 para reemplazar al 309. Hubo hatchback de tres y cinco puertas, sedán, rural (Break) y un cabriolet diseñado y fabricado por Pininfarina. Tuvo un primer restyling en 1997 y otro en 1999, y el 307 lo reemplazó a partir de 2001; el cabriolet y la rural siguieron hasta 2002.",
          "En la Argentina, las primeras unidades llegaron importadas a fines de 1995. Desde 1996 se fabricó en la planta de El Palomar, en tiempos de SEVEL y después de Peugeot-Citroën Argentina, que produjo más de 50.000 unidades hasta 2001 (algunas fuentes dicen 2002). El 306 también corrió en el TC2000.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Los 306 argentinos",
        items: [
          "Fabricados en El Palomar: el hatchback de cinco puertas y el sedán, con un baúl de 443 litros. Versiones como ST y XR Boreal.",
          "Motores nacionales: 1.8 nafta de 103 CV, 1.8 16 válvulas de 112 CV (desde el restyling), 1.9 diésel de 70 CV, 1.9 turbodiésel de 90 CV y 2.0 HDi de 90 CV, siempre con caja manual de cinco marchas.",
          "Importados: el tres puertas (XSi 2.0 de 123 CV, la más vendida de las deportivas, y unas pocas S16), la rural Break (1.8 16V o 1.9 diésel) y el cabriolet (1.6 o 2.0).",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Peugeot_306_Sedan_(47366930902).jpg/1280px-Peugeot_306_Sedan_(47366930902).jpg",
          alt: "Peugeot 306 sedán gris",
          pie: "Peugeot 306 sedán, la carrocería que se fabricó en El Palomar junto al cinco puertas.",
          autor: "Guillaume Vachey",
          licencia: "CC0 (dominio público)",
          licenciaUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Peugeot_306_Sedan_(47366930902).jpg",
          ancho: 1280,
          alto: 869,
        },
      },
      {
        tipo: "texto",
        titulo: "La 306 S16, la joya de la gama",
        parrafos: [
          "La S16 apareció en octubre de 1993 en tres y cinco puertas, como sucesora del 309 GTI 16. Su motor XU10J4 es un 2.0 de 16 válvulas con admisión variable, de 155 CV al lanzamiento y 150 CV desde julio de 1994, con caja de cinco marchas. La prensa elogió sobre todo su chasis: el eje trasero autodireccional la hace muy ágil.",
          "En octubre de 1996 llegó el gran cambio: el motor XU10J4RS de 167 CV y la primera caja de seis marchas de serie de Peugeot, con llantas Cyclone de 15 pulgadas y solo en tres puertas. En Francia siguió llamándose S16; en el Reino Unido se vendió como GTI-6, con 220 km/h de velocidad máxima y 1.214 kg. La producción terminó en junio de 2001 en Poissy, con unas 26.000 S16 en total.",
          "En la Argentina llegaron muy pocas, todas importadas. Hoy una S16 original es una rareza buscada por los fanáticos de la marca.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Peugeot_306_GTI6_(cropped).jpg/1280px-Peugeot_306_GTI6_(cropped).jpg",
          alt: "Peugeot 306 GTI-6 naranja",
          pie: "La versión de 167 CV y seis marchas, vendida como GTI-6 en el Reino Unido.",
          autor: "Andrew Eaton",
          licencia: "CC BY-SA 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Peugeot_306_GTI6_(cropped).jpg",
          ancho: 1280,
          alto: 660,
        },
      },
      {
        tipo: "lista",
        titulo: "Las deportivas del 306",
        items: [
          "XSi: 2.0 de 8 válvulas y 123 CV. La más común en la Argentina.",
          "S16 fase 1 (1993–1996): 2.0 16V de 150 a 155 CV según el año, caja de cinco marchas, tres y cinco puertas. Serie «Le Mans» de 400 unidades rojas en 1993.",
          "S16 de seis marchas (1996–2001): 167 CV, solo tres puertas. Desde fines de 1997 en Francia, versiones Premium (con aire acondicionado) y Confort.",
          "Rallye (1998): unas 500 unidades aligeradas (1.163 kg), solo en el Reino Unido y con volante a la derecha.",
          "306 Maxi: la versión de rally de Peugeot Sport, con la que Gilles Panizzi fue campeón de Francia en 1996 y 1997.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/2014_Rally_Bohemia_Legend_-_Peugeot_306_S16_Maxi.jpg/1280px-2014_Rally_Bohemia_Legend_-_Peugeot_306_S16_Maxi.jpg",
          alt: "Peugeot 306 Maxi en un rally",
          pie: "Un Peugeot 306 Maxi en el Rally Bohemia Legend de 2014.",
          autor: "Miloslav Rejha",
          licencia: "CC BY 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:2014_Rally_Bohemia_Legend_-_Peugeot_306_S16_Maxi.jpg",
          ancho: 1280,
          alto: 853,
        },
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Correa de distribución: cada 3 años o unos 50.000 km, con la bomba de agua. Un tic-tac que sube con las vueltas es señal de alarma.",
          "Eje trasero: bujes gastados, golpes atrás y desgaste desparejo de los neumáticos traseros o comba negativa visible, que delatan rodamientos de los brazos gastados. En un auto bajado, revisarlo con más cuidado.",
          "S16 fase 1: membranas de la admisión variable perforadas, marcha irregular en frío (válvula de ralentí) y soporte superior del motor fisurado.",
          "Óxido: detrás de los zócalos, pasarruedas delanteros, el trasero izquierdo, los anclajes de los cinturones traseros y la boca de carga de combustible.",
          "Electricidad: mazos de cables de las puertas (levantavidrios y cierre centralizado) y testigo del airbag por un cable cortado bajo los asientos.",
          "En una S16, verificar la autenticidad: número de chasis, motor 16 válvulas, caja de seis marchas y llantas en las de 167 CV. Una XSi disfrazada vale mucho menos.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autocosmos — Autos Clásicos de Argentina: Peugeot 306", url: "https://noticias.autocosmos.com.ar/2024/07/04/autos-clasicos-de-argentina-peugeot-306" },
      { titulo: "Autocosmos — Historia: Peugeot 306 festeja 30 años", url: "https://noticias.autocosmos.com.ar/2023/02/22/historia-peugeot-306-festeja-30-anos" },
      { titulo: "L'argus — Peugeot 306 S16, de la déception à la rédemption", url: "https://www.largus.fr/actualite-automobile/peugeot-306-s16-de-la-deception-a-la-redemption-10477390.html" },
      { titulo: "PistonHeads — Peugeot 306 GTI-6 buying guide", url: "https://www.pistonheads.com/news/ph-buying-guides/peugeot-306-gti-6--ph-used-buying-guide/34887" },
      { titulo: "Peugeot Sport — 306 Maxi", url: "https://www.peugeot-sport.com/en/old_car/306maxi" },
    ],
    modelo: { marca: "Peugeot", modelos: ["306", "306 S16"] },
  },
  {
    slug: "renault-clio-williams",
    titulo: "Renault Clio Williams",
    tituloSeo: "Renault Clio Williams (1993–1996): historia, Argentina y guía de compra",
    kicker: "Guía de modelo · 1993–1996",
    resumen:
      "Azul, llantas doradas y 150 CV: la Clio nacida para homologar el rally. En la Argentina llegaron unas 200, corrieron en los rallies nacionales y una fue Safety Car del Gran Premio de Fórmula 1 de 1996.",
    descripcionSeo:
      "Renault Clio Williams (1993–1996): historia, las unidades importadas a la Argentina, el Safety Car de la F1 de 1996, cómo reconocer una auténtica y qué revisar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/1994_Renault_Clio_16V_Williams_(14345194184).jpg/1280px-1994_Renault_Clio_16V_Williams_(14345194184).jpg",
      alt: "Renault Clio Williams azul con llantas doradas",
      pie: "Renault Clio Williams de 1994.",
      autor: "Kieran White",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1994_Renault_Clio_16V_Williams_(14345194184).jpg",
      ancho: 1280,
      alto: 720,
    },
    cifras: [
      { valor: "150 CV", etiqueta: "motor 2.0 16V F7R" },
      { valor: "≈12.000", etiqueta: "fabricadas en tres series" },
      { valor: "≈200", etiqueta: "importadas a la Argentina" },
      { valor: "1996", etiqueta: "Safety Car de la F1 en Buenos Aires" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Historia",
        parrafos: [
          "Para correr en rally en la clase de 2 litros, Renault necesitaba vender al menos 2.500 unidades de calle. Así nació la Clio Williams, presentada en 1993 y bautizada en honor al equipo Williams, campeón de Fórmula 1 con motor Renault; el primer auto fue para Frank Williams.",
          "Usa el motor F7R de 1.998 cm³ y 16 válvulas, con 150 CV a 6.100 rpm, en una carrocería de 990 kg con trochas ensanchadas, pintura azul y llantas Speedline doradas de 15 pulgadas: 215 km/h y 0 a 100 km/h en 7,8 segundos. Las primeras 3.800 llevaban una placa numerada. La demanda superó todo lo previsto y se fabricaron unas 12.000 en tres series hasta 1996, incluidas 500 «Swiss Champion» para Suiza.",
        ],
      },
      {
        tipo: "texto",
        titulo: "La Clio Williams en la Argentina",
        parrafos: [
          "CIADEA, entonces a cargo de Renault en el país, la lanzó en noviembre de 1994 a unos 30.000 pesos, casi el precio de una Laguna. Renault anunció 200 unidades, de la segunda serie; el club de propietarios habla de unas 250 patentadas entre 1994 y 1998, entre particulares y autos de competición.",
          "Muchas corrieron en los rallies nacionales, donde fue una ganadora. Y una Clio Williams cumplió el papel de Safety Car en el Gran Premio de la Argentina de Fórmula 1 de 1996, en el Autódromo de Buenos Aires.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/1994_Renault_Clio_Williams_16V_(9066809986).jpg/1280px-1994_Renault_Clio_Williams_16V_(9066809986).jpg",
          alt: "Renault Clio Williams estacionada",
          pie: "Clio Williams de 1994: azul, llantas doradas y nada más.",
          autor: "Niels de Wit",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1994_Renault_Clio_Williams_16V_(9066809986).jpg",
          ancho: 1280,
          alto: 926,
        },
      },
      {
        tipo: "lista",
        titulo: "Cómo reconocer una auténtica",
        items: [
          "El motor tiene que ser el F7R 2.0, no el F7P 1.8 de la Clio 16V, que se parece mucho por fuera.",
          "Número de chasis y documentación de importación: con tan pocas unidades en el país, la historia de cada auto suele ser rastreable a través del club.",
          "Trochas anchas, guardabarros específicos, llantas Speedline doradas y la «W» en los asientos.",
          "Desconfiar de una Clio pintada de azul con llantas doradas a precio de ganga: es la réplica clásica.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Historial de competición: muchas corrieron rally. Revisar la carrocería en busca de reparaciones, soldaduras y torres de suspensión deformadas.",
          "Motor: distribución al día, consumo de aceite y juntas. El F7R es robusto si se cuidó.",
          "Caja y embrague, muy exigidos en un auto de uso deportivo.",
          "Piezas específicas (llantas, paragolpes, tapizados) caras y difíciles de conseguir: un auto completo y original vale mucho más.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Autotest — Historia del Renault Clio Williams", url: "https://autotest.com.ar/noticias/particular-historia-primer-renault-clio-williams/" },
      { titulo: "Parabrisas — Autos clásicos: Renault Clio Williams", url: "https://parabrisas.perfil.com/noticias/clasicos/autos-clasicos-renault-clio-williams-historia.phtml" },
      { titulo: "Monkey Motor — Autos raros: Renault Clio Williams", url: "https://www.monkeymotor.net/2018/07/autos-raros-renault-clio-williams.html" },
      { titulo: "ClioWilliamsClub Argentina", url: "http://www.cliowilliams.com.ar/" },
      { titulo: "Renault The Originals — Clio Williams", url: "https://theoriginals.renault.com/en/clio-williams" },
    ],
    modelo: { marca: "Renault", modelos: ["Clio Williams", "Clio I"] },
  },
  {
    slug: "bmw-z4",
    titulo: "BMW Z4 (E85/E86)",
    tituloSeo: "BMW Z4 E85/E86 (2002–2008): historia, Z4 M, la Z4 en Argentina y guía de compra",
    kicker: "Guía de modelo · 2002–2008",
    resumen:
      "El roadster que reemplazó a la Z3: líneas de Chris Bangle, el Coupé E86 y la Z4 M de 343 CV con el motor de la M3 E46. BMW Group Argentina la lanzó en 2003.",
    descripcionSeo:
      "BMW Z4 E85/E86 (2002–2008): historia, motores, Coupé, Z4 M, la Z4 en la Argentina, dirección eléctrica, capota y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/BMW_Z4_Roadster_2.2i_%28E85%29_front.JPG/1280px-BMW_Z4_Roadster_2.2i_%28E85%29_front.JPG",
      alt: "BMW Z4 Roadster 2.2i (E85)",
      pie: "BMW Z4 Roadster 2.2i (E85).",
      autor: "Tokumeigakarinoaoshima",
      licencia: "CC0 (dominio público)",
      licenciaUrl: "https://commons.wikimedia.org/wiki/File:BMW_Z4_Roadster_2.2i_(E85)_front.JPG",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_Z4_Roadster_2.2i_(E85)_front.JPG",
      ancho: 1280,
      alto: 959,
    },
    cifras: [
      { valor: "≈198.000", etiqueta: "Z4 E85/E86 fabricadas (2002–2008)" },
      { valor: "343 CV", etiqueta: "de la Z4 M, con el motor de la M3 E46" },
      { valor: "USD 58.400", etiqueta: "precio de la Z4 2.5i en la Argentina en 2003" },
      { valor: "4.581", etiqueta: "Z4 M Coupé, según BMW" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "La sucesora de la Z3",
        parrafos: [
          "La Z4 se presentó en el Salón de París de 2002 para reemplazar a la BMW Z3, y como ella se fabricó solo en Spartanburg, Estados Unidos. El diseño, del danés Anders Warming bajo la dirección de Chris Bangle, rompió con el estilo retro de la Z3: capó larguísimo, superficies cóncavas y voladizos muy cortos. Es más grande y bastante más rígida, y fue la primera BMW con dirección asistida eléctrica.",
          "BMW Group Argentina la lanzó en septiembre de 2003, en versión 2.5i Executive, a USD 58.400. En 2006 llegaron el restyling, los motores N52 (3.0si de 265 CV), el Coupé E86 y las Z4 M con el seis cilindros S54 de la M3 E46: 3,2 litros, 343 CV, caja manual de seis marchas y dirección hidráulica. Según BMW se hicieron 5.387 Z4 M Roadster y 4.581 Z4 M Coupé.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/BMW_Z4_M_Coupe_%289682972010%29.jpg/1280px-BMW_Z4_M_Coupe_%289682972010%29.jpg",
          alt: "BMW Z4 M Coupé",
          pie: "BMW Z4 M Coupé (E86), con el motor de la M3 E46.",
          autor: "FotoSleuth",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:BMW_Z4_M_Coupe_(9682972010).jpg",
          ancho: 1280,
          alto: 772,
        },
      },
      {
        tipo: "lista",
        titulo: "Las versiones",
        items: [
          "2.2i, 2.5i y 3.0i (2003–2005): seis cilindros M54 de 170 a 231 CV.",
          "2.0i (2005–2008): cuatro cilindros de 150 CV, la más económica.",
          "2.5si y 3.0si (2006–2008): seis cilindros N52 de 218 y 265 CV.",
          "Coupé E86 (2006–2008): solo en 3.0si y Z4 M; mucho más rígido que el roadster.",
          "Z4 M Roadster y M Coupé (2006–2008): motor S54 de 343 CV, autoblocante, frenos de M3 y dirección hidráulica.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Dirección eléctrica (todas salvo la Z4 M): el motor de asistencia está en la columna. Si falla, la dirección se pone muy dura, se enciende un testigo y el motor puede perder potencia. El repuesto es caro; probá la dirección a fondo en maniobras.",
          "Capota: que abra y cierre sin tirones. El motor de la capota está en un hueco que se llena de agua si los drenajes están tapados, y termina quemándose.",
          "Motores M54 (hasta 2005): consumo de aceite, respiradero del cárter, sellos del VANOS y junta del soporte del filtro de aceite. Motores N52 (desde 2006): bomba de agua eléctrica y termostato.",
          "Z4 M: cojinetes de biela y VANOS, como en la M3 E46. Pedí facturas.",
          "Neumáticos run-flat, que endurecen el andar, y tren delantero (alineación y bujes). El óxido no suele ser un problema en la Z4.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir y cuánto cuesta?",
        parrafos: [
          "Para pasear alcanza una 2.5i. La 3.0si, y mejor todavía en Coupé, suma el sonido y la elasticidad del seis cilindros BMW. Las Z4 M, y sobre todo el M Coupé, son autos de colección.",
          "En la Argentina las unidades son escasas: en los avisos de diciembre de 2026 se ve, por ejemplo, una Z4 de 2003 a USD 35.000. Son precios pedidos, no de venta. Antes de comprar, conviene que la revise un taller especializado en BMW y verificar la documentación.",
        ],
      },
    ],
    fuentes: [
      { titulo: "BMW Group Argentina — El nuevo BMW Z4 llega a la Argentina (2003)", url: "https://www.press.bmwgroup.com/argentina/article/attachment/T0052695ES/76644" },
      { titulo: "Wikipedia — BMW Z4 (E85)", url: "https://en.wikipedia.org/wiki/BMW_Z4_(E85)" },
      { titulo: "BMW M — BMW Z4 M Coupé E86", url: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-z4-m-coupe-e86.html" },
      { titulo: "Classic & Sports Car — Buyer's guide BMW Z4", url: "https://www.classicandsportscar.com/node/49452" },
    ],
    modelo: { marca: "BMW", modelos: ["Z4"] },
  },
  {
    slug: "porsche-911-refrigerado-por-aire",
    titulo: "Porsche 911 refrigerado por aire",
    tituloSeo: "Porsche 911 refrigerado por aire (1963–1998): generaciones y guía de compra",
    kicker: "Guía de modelo · 1963–1998",
    resumen:
      "Del 901 de 1963 al 993 de 1998: las cinco décadas del 911 con motor bóxer enfriado por aire, el 911 S que ganó en la Argentina en 1967, y qué revisar antes de comprar uno.",
    descripcionSeo:
      "Porsche 911 refrigerado por aire: el original, la serie G y el 930 Turbo, el 964 y el 993. Historia, el 911 en la Argentina, puntos débiles y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/1967_Porsche_911S_Coupe.jpg/1280px-1967_Porsche_911S_Coupe.jpg",
      alt: "Porsche 911 S coupé de 1967",
      pie: "Porsche 911 S coupé de 1967.",
      autor: "Coolalabright",
      licencia: "CC BY 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1967_Porsche_911S_Coupe.jpg",
      ancho: 1280,
      alto: 854,
    },
    cifras: [
      { valor: "1963", etiqueta: "presentación en Frankfurt, como 901" },
      { valor: "82", etiqueta: "autos que llevaron el nombre 901" },
      { valor: "1967", etiqueta: "victoria de un 911 S en el Gran Premio de Argentina" },
      { valor: "1998", etiqueta: "fin del 993, el último enfriado por aire" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Del 901 al 911",
        parrafos: [
          "Porsche presentó su nuevo deportivo en el Salón de Frankfurt de 1963 con el nombre 901. Peugeot reclamó que en Francia tenía la exclusividad de los nombres de tres cifras con un cero en el medio, y solo 82 autos llegaron a llevar el nombre 901: desde entonces es el 911. La producción en serie empezó en septiembre de 1964.",
          "La receta no cambió durante 35 años: un seis cilindros bóxer enfriado por aire, montado detrás del eje trasero, como en el 356 pero con dos cilindros más. El primero era un 2.0 de 130 CV con caja de cinco marchas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Las generaciones refrigeradas por aire",
        items: [
          "911 original (1963–1973): paragolpes cromados finos, motores de 2.0 a 2.4 litros, versiones T, E, S y el Carrera RS 2.7 de 1973. Son los más buscados y los más caros.",
          "Serie G (1974–1989): paragolpes con fuelles para las normas de seguridad estadounidenses, motores 2.7, 3.0 (911 SC) y 3.2 (Carrera). En 1975 llegó el 930 Turbo. Se hizo en grandes cantidades y sigue siendo la puerta de entrada más accesible.",
          "964 (1989–1994): por fuera parecido, pero con un 85 % de piezas nuevas, motor 3.6 de 250 CV, dirección asistida, ABS y la primera versión con tracción integral (Carrera 4).",
          "993 (1994–1998): el último enfriado por aire, con suspensión trasera multibrazo y un acabado muy cuidado. Para muchos, el mejor de todos. En 1997 lo reemplazó el 996, con motor enfriado por agua.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Porsche_911_SC-3.0_%281981%29._%2855023597381%29.jpg/1280px-Porsche_911_SC-3.0_%281981%29._%2855023597381%29.jpg",
          alt: "Porsche 911 SC 3.0 de 1981",
          pie: "Un 911 SC 3.0 de 1981, de la serie G.",
          autor: "Txemari",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Porsche_911_SC-3.0_(1981)._(55023597381).jpg",
          ancho: 1280,
          alto: 854,
        },
      },
      {
        tipo: "texto",
        titulo: "El 911 en la Argentina",
        parrafos: [
          "En 1967 el polaco Sobiesław Zasada ganó el Gran Premio Internacional de Turismo de la Argentina al volante de un 911 S, una victoria importante en la historia del 911 en los rallies. En 2026, casi sesenta años después, volvió al país para correr el Gran Premio Argentino Histórico.",
          "Desde hace unos treinta años, Nordenwagen es el importador oficial de Porsche en la Argentina y Uruguay. El Porsche Club Argentina se fundó en 1995, y en 2025 Porsche Argentina se convirtió en Porsche Classic Partner, el programa oficial de mantenimiento y restauración de clásicos de la marca.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: los 911 anteriores a 1976 no tienen la carrocería galvanizada. Revisá zócalos, piso, soportes de la batería, torretas delanteras, el borde del parabrisas y la parte trasera de los guardabarros.",
          "Pérdidas de aceite: el bóxer pierde un poco casi siempre, pero un motor muy sucio o con humo azul puede necesitar un armado completo, que es caro.",
          "Tensores de cadena de distribución en los serie G hasta 1983: lo ideal es que tengan los tensores alimentados por aceite del Carrera 3.2. Ruidos de cadena al arrancar son mala señal.",
          "Intercambiadores de calor (la calefacción) y escapes: oxidados o perforados, hacen entrar gases al habitáculo.",
          "Caja: la 915 (hasta 1986) tiene sincronizados que se gastan, sobre todo el de segunda; la G50 (desde 1987) es más robusta. En los 964, el volante bimasa y las pérdidas en la base de los cilindros.",
          "Historial y originalidad: número de motor y de chasis que coincidan, facturas, y una revisión por un taller especializado. Abundan las réplicas de RS y los serie G convertidos en «backdate».",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "Un serie G Carrera 3.2 es el 911 clásico más fácil de usar y de mantener. El 964 suma confort y equipamiento, y el 993 es el más moderno de los enfriados por aire. Los 911 originales de los años sesenta y los RS son autos de colección, con precios en otra escala. En todos los casos, el estado y el historial valen más que el año o la versión.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Porsche — A brief history of the Porsche 911", url: "https://www.porsche.com/stories/innovation/a-brief-history-of-the-porsche-911/" },
      { titulo: "Wikipedia — Porsche 911", url: "https://en.wikipedia.org/wiki/Porsche_911" },
      { titulo: "Porsche Newsroom — Siete generaciones del 911", url: "https://newsroom.porsche.com/en/products/porsche-one-millionth-911-milestone-seven-generations-13735.html" },
      { titulo: "Porsche Newsroom — El regreso de Sobiesław Zasada a la Argentina", url: "https://newsroom.porsche.com/es/2026/deportes-estilo-de-vida/pla-porsche-argentina-legendario-piloto-rally-zasada-43526.html" },
      { titulo: "Porsche Newsroom — 75 años de Porsche en la Argentina", url: "https://newsroom.porsche.com/es/2023/compania/Porsche-celebra-en-Argentina-el-75-aniversario-de-la-marca-y-presenta-la-renovación-del-SUV-deportivo-Porsche-Cayenne-33467.html" },
      { titulo: "Porsche Newsroom — Porsche Argentina, Porsche Classic Partner", url: "https://newsroom.porsche.com/es/2025/compania/porsche-argentina-se-convierte-en-porsche-classic-partner-especialistas-en-el-mantenimiento-y-restauracin-de-vehculos-clsicos.html" },
      { titulo: "Classic.com — Market guide: Porsche 993", url: "https://www.classic.com/blog/market-guide-porsche-993/" },
    ],
    modelo: { marca: "Porsche", modelos: ["911", "911 930", "911 964", "911 993"] },
  },
  {
    slug: "porsche-924-944-968",
    titulo: "Porsche 924, 944 y 968",
    tituloSeo: "Porsche 924, 944 y 968 (1976–1995): historia y guía de compra",
    kicker: "Guía de modelo · 1976–1995",
    resumen:
      "Los Porsche de motor delantero y caja trasera: el 924 que salvó a la marca, el 944 de líneas musculosas y el 968 de 240 CV. La manera más accesible de tener un Porsche clásico.",
    descripcionSeo:
      "Porsche 924, 944 y 968: historia de los transaxle de motor delantero, versiones, correas de distribución y de ejes de balance, óxido y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/1989_Porsche_944_Turbo%2C_front_left%2C_07-05-2024.jpg/1280px-1989_Porsche_944_Turbo%2C_front_left%2C_07-05-2024.jpg",
      alt: "Porsche 944 Turbo de 1989, vista delantera izquierda",
      pie: "Porsche 944 Turbo de 1989.",
      autor: "MercurySable99",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1989_Porsche_944_Turbo,_front_left,_07-05-2024.jpg",
      ancho: 1280,
      alto: 856,
    },
    cifras: [
      { valor: "+160.000", etiqueta: "Porsche 944 fabricados" },
      { valor: "1982–1991", etiqueta: "años del 944" },
      { valor: "240 CV", etiqueta: "del 968, con VarioCam" },
      { valor: "4 años", etiqueta: "intervalo para cambiar las correas" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Motor adelante, caja atrás",
        parrafos: [
          "El 924 (1976–1988) nació con un motor de origen Audi y una caja montada en el eje trasero (transaxle), para un reparto de pesos casi perfecto. Fue un éxito de ventas en una época difícil para Porsche.",
          "El 944 (1982–1991) tomó la base del 924 con guardabarros ensanchados, inspirados en el 924 Carrera GT, y un motor propio: un cuatro cilindros de 2,5 litros de aluminio, que es en esencia la mitad del V8 del 928, con ejes de balance para que funcione suave. Hubo versiones S de 16 válvulas, el Turbo y el S2 de 3 litros, también en cabriolet.",
          "El 968 (1991–1995) es la evolución final: Porsche declaró un 83 % de piezas nuevas, un 3.0 con distribución variable VarioCam de 240 CV, caja manual de seis marchas o Tiptronic, y la versión Club Sport aligerada. Se hicieron entre 11.000 y 13.000.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/1995_Porsche_968_Coup%C3%A9_in_Speed_Yellow%2C_front_right.jpg/1280px-1995_Porsche_968_Coup%C3%A9_in_Speed_Yellow%2C_front_right.jpg",
          alt: "Porsche 968 coupé amarillo de 1995",
          pie: "Porsche 968 coupé de 1995, la última evolución.",
          autor: "Mr.choppers",
          licencia: "CC BY-SA 3.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1995_Porsche_968_Coup%C3%A9_in_Speed_Yellow,_front_right.jpg",
          ancho: 1280,
          alto: 810,
        },
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Correas: la de distribución y la de los ejes de balance se cambian cada cuatro años como mucho, junto con los rodillos, y antes si el auto hace muchos kilómetros. El motor es de interferencia: si la correa se corta, la reparación es muy cara. Sin factura reciente, contá con hacerlo apenas lo compres, aunque el auto haya estado parado.",
          "Vibración entre 2.800 y 3.200 rpm: problema en los ejes de balance (puesta a punto o correa).",
          "Bomba de agua: conviene cambiarla una vez de cada dos cambios de correa. En el 968, revisá también los patines del tensor de la cadena de levas.",
          "Óxido: las carrocerías están galvanizadas y resisten bien, pero los zócalos pueden pudrirse desde adentro, y una mala restauración anterior hace aparecer óxido enseguida.",
          "Tablero fisurado en los 944, levantavidrios y electricidad en general.",
          "Pedí siempre una revisión previa por un taller que conozca los Porsche transaxle.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "El 924 es el más económico, y el 924 S de fines de los ochenta tiene el motor del 944. El 944 es el más fácil de encontrar y el que tiene el verdadero carácter Porsche; el S2 y el Turbo son los más potentes. El 968 es el más raro y el más pulido de la familia, y su precio lo refleja.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Porsche Club GB — 944 Buyers' Guide", url: "https://www.porscheclubgb.com/Buying-Guides/944-Buyers-Guide" },
      { titulo: "Porsche Club GB — 968 Buyers' Guide", url: "https://www.porscheclubgb.com/Buying-Guides/968-Buyers-Guide" },
      { titulo: "Classics World — Porsche 944 buyer's guide", url: "https://classicsworld.co.uk/guides/porsche-944-buyers-guide/" },
      { titulo: "Motorious — Porsche 944 buying guide", url: "https://www.motorious.com/articles/highlights/porsche-944-buying-guide/" },
      { titulo: "Elferspot — Porsche 968 buyer's guide", url: "https://www.elferspot.com/l/2320379" },
      { titulo: "Hagerty UK — Buying guide Porsche 924", url: "https://www.hagerty.co.uk/articles/buying-guides/buying-guide-porsche-924/" },
    ],
    modelo: { marca: "Porsche", modelos: ["924", "944", "968"] },
  },
  {
    slug: "alfa-romeo-spider",
    titulo: "Alfa Romeo Spider (1966–1993)",
    tituloSeo: "Alfa Romeo Spider Duetto (1966–1993): las cuatro series y guía de compra",
    kicker: "Guía de modelo · 1966–1993",
    resumen:
      "El roadster de Pininfarina que se fabricó durante 27 años: del Duetto de «El graduado» a la última serie de 1993, con el doble árbol de levas Alfa Romeo. Más de 124.000 unidades.",
    descripcionSeo:
      "Alfa Romeo Spider 105/115 (1966–1993): Duetto, Coda Tronca, Aerodinamica y serie 4, Alfa Romeo en la Argentina, óxido y mecánica: qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Arese_Museo_Storico_Alfa_Romeo_1966_1600_Spider_Duetto_2.jpg/1280px-Arese_Museo_Storico_Alfa_Romeo_1966_1600_Spider_Duetto_2.jpg",
      alt: "Alfa Romeo 1600 Spider Duetto de 1966 en el Museo Alfa Romeo de Arese",
      pie: "Spider Duetto 1600 de 1966, en el Museo Histórico Alfa Romeo de Arese.",
      autor: "Zairon",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Arese_Museo_Storico_Alfa_Romeo_1966_1600_Spider_Duetto_2.jpg",
      ancho: 1280,
      alto: 676,
    },
    cifras: [
      { valor: "+124.000", etiqueta: "Spider fabricados" },
      { valor: "1966–1993", etiqueta: "27 años de producción" },
      { valor: "4", etiqueta: "series" },
      { valor: "1923", etiqueta: "llegada del primer Alfa Romeo a la Argentina" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Un diseño de Pininfarina que duró tres décadas",
        parrafos: [
          "El Spider (series 105/115) se presentó en el Salón de Ginebra de 1966, sobre la base mecánica de la Giulia, con un diseño de Pininfarina que venía de sus prototipos de fines de los años cincuenta. El nombre Duetto salió de un concurso público, y la fama llegó en 1967, cuando Dustin Hoffman lo manejó en «El graduado».",
          "Se fabricó hasta abril de 1993 en cuatro series, con más de 124.000 unidades. Fue el último Alfa Romeo de tracción trasera hasta el 8C Competizione de 2007.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Las cuatro series",
        items: [
          "Serie 1 «Duetto» (1966–1969): cola redondeada «boattail», 1600, luego 1750 Veloce y 1300 Junior. Unas 13.700 unidades; la más buscada.",
          "Serie 2 «Coda Tronca» (1969–1982): cola cortada, motores 1300, 1600, 1750 y 2000. La más fabricada, con más de 51.800 unidades.",
          "Serie 3 «Aerodinamica» (1983–1989): paragolpes y alerón trasero de goma, y un interior nuevo tras la compra de Alfa Romeo por Fiat en 1986.",
          "Serie 4 (1990–1993): la más modernizada, con paragolpes del color de la carrocería, inyección electrónica y una línea más limpia.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/1969_Alfa_Romeo_Spider_Duetto_1750_Boat_Tail_Spider.jpg/1280px-1969_Alfa_Romeo_Spider_Duetto_1750_Boat_Tail_Spider.jpg",
          alt: "Alfa Romeo Spider 1750 de 1969 con cola redondeada",
          pie: "Spider 1750 de 1969, el último año de la cola redondeada.",
          autor: "Calreyn88",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1969_Alfa_Romeo_Spider_Duetto_1750_Boat_Tail_Spider.jpg",
          ancho: 1280,
          alto: 710,
        },
      },
      {
        tipo: "texto",
        titulo: "Alfa Romeo en la Argentina",
        parrafos: [
          "La historia empieza en 1923, cuando el empresario Eduardo Carú importó el primer Alfa Romeo al país, un RL que se hizo conocer en las competencias locales. Más tarde, la marca quedó ligada para siempre a Juan Manuel Fangio, campeón mundial con Alfa Romeo en 1951.",
          "Con la apertura de las importaciones de 1991, Sevel empezó a comercializar Alfa Romeo en la Argentina. Por eso hoy circulan muchos 33, 145, 146, 155 y 164 de los años noventa, mientras que los Spider clásicos son más escasos: en los avisos de diciembre de 2026 se ve, por ejemplo, un Spider 2000 de 1978 a USD 57.000.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: es el gran enemigo de los Alfa de la época. Zócalos (claves para la rigidez de un descapotable; en la serie 4 las tapas plásticas los esconden), piso, pasarruedas, base del parabrisas y bajos de puertas.",
          "Calidad de la restauración: casi todos los Spider ya fueron restaurados alguna vez. Mirá ajustes, soldaduras y masilla.",
          "Caja: el sincronizado de segunda es débil en las 105/115. Que entre sin rascar en frío.",
          "Motor doble árbol: presión de aceite, humo y pérdidas. Radiador limpio y con buen anticongelante, porque uno tapado recalienta el motor.",
          "Capota, burletes y filtraciones de agua, que alimentan el óxido del piso.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "El Duetto y el 1750 de cola redondeada son los más bellos y los más caros. Una serie 2 con motor 2000 es el mejor equilibrio entre estilo, prestaciones y precio. Las series 3 y 4 son las más fáciles de usar todos los días, con la serie 4 como la más moderna.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Stellantis — Alfa Romeo cumple 100 años en la Argentina", url: "https://www.media.stellantis.com/ar-es/alfa-romeo/press/alfa-romeo-cumple-100-anos-en-argentina-diseno-elegancia-y-deportividad" },
      { titulo: "Wikipedia — Alfa Romeo Spider", url: "https://en.wikipedia.org/wiki/Alfa_Romeo_Spider" },
      { titulo: "Wikipedia — Sevel Argentina", url: "https://en.wikipedia.org/wiki/Sevel_Argentina" },
      { titulo: "Goodwood — Alfa Romeo Spider buyer's guide", url: "https://insurance.goodwood.com/buyers-guide/alfa-romeo-spider/" },
      { titulo: "Classic & Sports Car — Buyer's guide Alfa Romeo Spider", url: "https://www.classicandsportscar.com/node/89090" },
      { titulo: "Hagerty — 1983–90 Alfa Romeo Spider buyer's guide", url: "https://hagerty.com/media/?p=432863" },
      { titulo: "Classics World — Alfa Romeo Spider S3 y S4", url: "https://classicsworld.co.uk/guides/alfa-romeo-spider-s3-s4-buyers-guide/" },
      { titulo: "Mercado Libre — Alfa Romeo de colección", url: "https://autos.mercadolibre.com.ar/coleccion/alfa-romeo/" },
    ],
    modelo: { marca: "Alfa Romeo", modelos: ["Spider"] },
  },
  {
    slug: "lancia-delta-hf-integrale",
    titulo: "Lancia Delta HF Integrale",
    tituloSeo: "Lancia Delta HF Integrale: seis títulos mundiales, Recalde 1988 y guía de compra",
    kicker: "Guía de modelo · 1986–1994",
    resumen:
      "El hatchback que ganó seis campeonatos mundiales de rally seguidos, y con el que Jorge Recalde ganó el Rally de Argentina de 1988, la única victoria de un argentino en el Mundial.",
    descripcionSeo:
      "Lancia Delta HF 4WD e Integrale (8V, 16V, Evoluzione y Evo II): historia, el triunfo de Jorge Recalde en el Rally de Argentina 1988, versiones y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/1992_Lancia_Delta_HF_Integrale_Evoluzione_HCC23.jpg/1280px-1992_Lancia_Delta_HF_Integrale_Evoluzione_HCC23.jpg",
      alt: "Lancia Delta HF Integrale Evoluzione de 1992",
      pie: "Lancia Delta HF Integrale Evoluzione de 1992.",
      autor: "MrWalkr",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:1992_Lancia_Delta_HF_Integrale_Evoluzione_HCC23.jpg",
      ancho: 1280,
      alto: 862,
    },
    cifras: [
      { valor: "6", etiqueta: "títulos mundiales de constructores seguidos (1987–1992)" },
      { valor: "1988", etiqueta: "victoria de Jorge Recalde en el Rally de Argentina" },
      { valor: "5.000", etiqueta: "autos de calle exigidos para homologar en Grupo A" },
      { valor: "310", etiqueta: "Evoluzione Martini 6" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Del Delta familiar al rey de los rallies",
        parrafos: [
          "El Delta se presentó en el Salón de Frankfurt de 1979, con diseño de Giorgetto Giugiaro sobre una base Fiat. En 1983 llegó el 1.6 HF Turbo, todavía de tracción delantera. Cuando se prohibieron los Grupo B para 1987, el Mundial pasó al Grupo A, que exigía fabricar al menos 5.000 autos de calle. Lancia ya tenía listo el Delta HF 4WD de 1986: turbo de 165 CV y tracción integral con un reparto de 56:44 entre adelante y atrás.",
          "En su primera temporada ganó 9 de las 13 carreras y los títulos de marcas y pilotos. A mediados de 1988 llegó el HF Integrale, con guardabarros ensanchados, y la evolución siguió con el 16 válvulas (1989), el Evoluzione (desde octubre de 1991) y el Evoluzione II (1993–1994). Entre 1987 y 1992, el Delta ganó seis campeonatos de constructores seguidos, cuatro de ellos también de pilotos.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Recalde, Córdoba 1988",
        parrafos: [
          "En el Rally de Argentina de 1988, el equipo oficial Martini Lancia llevó a Córdoba dos Delta Integrale: uno para el líder del campeonato, Miki Biasion, y otro para el cordobés Jorge Recalde, de Mina Clavero, con Jorge «Bicho» Del Buono como navegante. Recalde ganó con tres minutos de ventaja sobre Biasion. Sigue siendo el único argentino que ganó el Rally de Argentina y el único sudamericano que ganó una fecha del Mundial.",
          "Recalde volvió a ganar el Rally de Argentina en 1995, otra vez con un Lancia Delta Integrale. Murió en 2001, y el 10 de marzo es el Día Nacional del Rally Argentino en su honor.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Lancia_Delta_HF_Integrale_Evoluzione_%28Group_A%29_1X7A6642.jpg/1280px-Lancia_Delta_HF_Integrale_Evoluzione_%28Group_A%29_1X7A6642.jpg",
          alt: "Lancia Delta HF Integrale Evoluzione de Grupo A",
          pie: "Un Delta HF Integrale Evoluzione de Grupo A.",
          autor: "Alexander-93",
          licencia: "CC BY-SA 4.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Lancia_Delta_HF_Integrale_Evoluzione_(Group_A)_1X7A6642.jpg",
          ancho: 1280,
          alto: 854,
        },
      },
      {
        tipo: "lista",
        titulo: "Las versiones de calle",
        items: [
          "HF 4WD (1986–1987): la base de la homologación, con carrocería angosta.",
          "HF Integrale 8V (1988–1989): guardabarros ensanchados, más potencia y frenos mayores.",
          "HF Integrale 16V (1989–1991): motor de 16 válvulas y el capó con la joroba.",
          "HF Integrale Evoluzione (1991–1992): trochas más anchas, guardabarros aún más grandes y alerón regulable. Series especiales Martini 5 (400 unidades) y Martini 6 (310 unidades).",
          "HF Integrale Evoluzione II (1993–1994): 215 CV, catalizador y llantas de 16 pulgadas; la última y una de las más cotizadas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido: torretas de suspensión, piso, zócalos, debajo del parabrisas y portón trasero. Es el punto que más dinero cuesta.",
          "Historial de competencia o de uso fuerte: muchos Integrale corrieron o se usaron en pista. Golpes, soldaduras y modificaciones del motor.",
          "Transmisión: acople viscoso central, diferencial trasero Torsen y crucetas. Ruidos y vibraciones en curva.",
          "Turbo y refrigeración: humo, pérdidas de presión, radiador e intercooler.",
          "Repuestos: hay especialistas en Italia y en Europa, pero en la Argentina conviene tener un taller que ya conozca el modelo. Verificá la documentación de importación.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuánto vale?",
        parrafos: [
          "Los Integrale se cotizan muy alto y siguen subiendo, sobre todo los Evoluzione. Un Evoluzione Martini 6 de 1992 salió a subasta en Villa d'Este en 2026 con una estimación de 325.000 a 375.000 euros. Un 8V o un 16V en buen estado es más accesible, pero ya es un auto de colección.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Wikipedia — Jorge Recalde", url: "https://en.wikipedia.org/wiki/Jorge_Recalde_(rally_driver)" },
      { titulo: "eWRC — Rally de Argentina 1988, resultados", url: "https://www.ewrc-results.com/final/2473-marlboro-rally-of-argentina-1988/?ct=1" },
      { titulo: "Vía País — Homenaje a Recalde", url: "https://viapais.com.ar/cordoba/390149-rally-mundial-2018-homenajeando-a-recalde/" },
      { titulo: "Motor1 — Lancia Delta: todos los motores", url: "https://es.motor1.com/news/628563/lancia-delta-motores-versiones-historia/" },
      { titulo: "Diariomotor — Prueba Lancia Delta HF Integrale Evo 1 Martini 6", url: "https://www.diariomotor.com/noticia/prueba-lancia-delta-hf-integrale-evo-1-martini-6-1992" },
      { titulo: "Motorpasión — Lancia Delta HF Integrale", url: "https://www.motorpasion.com/pruebas-de-coches/lancia-delta-hf-integrale/amp" },
      { titulo: "Motor1 — Delta Martini 6 en subasta en Villa d'Este", url: "https://es.motor1.com/photos/925196/lancia-delta-hf-integrale-evoluzione-martini-6-1992/" },
      { titulo: "Classic Driver — Buying guide Lancia Delta HF Integrale", url: "https://www.classicdriver.com/en/node/1131771" },
    ],
    modelo: { marca: "Lancia", modelos: ["Delta"] },
  },
  {
    slug: "volkswagen-kombi",
    titulo: "Volkswagen Kombi (T1, T2 y T3)",
    tituloSeo: "Volkswagen Kombi T1, T2 y T3: historia, la Kombi brasileña y guía de compra",
    kicker: "Guía de modelo · 1950–2013",
    resumen:
      "De la T1 de ventanas partidas a la última Kombi brasileña de 2013: la historia del utilitario más famoso del mundo, las versiones que llegaron a la Argentina y qué revisar antes de comprar una.",
    descripcionSeo:
      "Volkswagen Kombi (Transporter): T1 «ventana partida», T2 «Bay Window», la Kombi fabricada en Brasil hasta 2013 y la T3. Historia, versiones, óxido y qué revisar antes de comprar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/2013_Volkswagen_Kombi_Last_Edition_%28T2%29_%2840150463423%29.jpg/1280px-2013_Volkswagen_Kombi_Last_Edition_%28T2%29_%2840150463423%29.jpg",
      alt: "Volkswagen Kombi Last Edition de 2013, bicolor celeste y blanca",
      pie: "Kombi Last Edition de 2013, la serie de despedida de la Kombi brasileña.",
      autor: "Rutger van der Maar",
      licencia: "CC BY 2.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:2013_Volkswagen_Kombi_Last_Edition_(T2)_(40150463423).jpg",
      ancho: 1280,
      alto: 903,
    },
    cifras: [
      { valor: "1950", etiqueta: "inicio de la producción en Alemania" },
      { valor: "≈1,55 millones", etiqueta: "Kombi fabricadas en Brasil (1957–2013)" },
      { valor: "56 años", etiqueta: "de producción ininterrumpida en Brasil" },
      { valor: "1.200", etiqueta: "unidades de la Kombi Last Edition" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Un Escarabajo convertido en utilitario",
        parrafos: [
          "La idea nació en 1947, cuando el importador holandés Ben Pon dibujó un furgón sobre la mecánica del Escarabajo, inspirado en los vehículos de transporte que usaba la fábrica de Wolfsburg. La producción del Transporter, o Type 2, empezó en 1950: motor bóxer enfriado por aire en la parte trasera, cabina adelantada y una caja que servía para carga, pasajeros, ambulancia o casa rodante.",
          "En la Argentina, como en Brasil, se la conoce como Kombi. Las generaciones se identifican con una T: la T1, la T2, la T3 y así sucesivamente.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Las generaciones",
        items: [
          "T1 (1950–1967 en Alemania): el parabrisas partido en dos le dio el apodo de «ventana partida». Motores de 1200 y 1500 cc. La versión Samba, con techo de lona y ventanillas en el techo, es la más cotizada. En Alemania se fabricaron más de 1,5 millones.",
          "T2 «Bay Window» (1967–1979 en Alemania): parabrisas de una sola pieza, más espacio, más confort y motores de 1600 a 2000 cc. Es la más fácil de usar de las enfriadas por aire.",
          "T3 (1979–1992 en Alemania): carrocería cuadrada, más grande, con motores enfriados primero por aire y luego por agua. Es la siguiente en subir de precio.",
          "T4 (desde 1990): motor adelante y tracción delantera; ya es otro concepto de vehículo.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/1956_Volkswagen_Type_2_T1_Kombi_%2821273219124%29.jpg/1280px-1956_Volkswagen_Type_2_T1_Kombi_%2821273219124%29.jpg",
          alt: "Volkswagen Type 2 T1 Kombi de 1956 con parabrisas partido",
          pie: "Una T1 Kombi de 1956, con el parabrisas partido.",
          autor: "Sicnag",
          licencia: "CC BY 2.0",
          licenciaUrl: "https://creativecommons.org/licenses/by/2.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:1956_Volkswagen_Type_2_T1_Kombi_(21273219124).jpg",
          ancho: 1280,
          alto: 853,
        },
      },
      {
        tipo: "texto",
        titulo: "La Kombi brasileña, la que conocemos en la Argentina",
        parrafos: [
          "La primera Kombi brasileña salió de la planta de São Bernardo do Campo, cerca de São Paulo, el 2 de septiembre de 1957: fue el primer Volkswagen fabricado fuera de Alemania. Mientras en Europa la T2 dejó de fabricarse en 1979, en Brasil siguió hasta diciembre de 2013, con unas 1,55 millones de unidades en total. Desde los años setenta se exportó a muchos países, y la Argentina fue uno de sus principales mercados.",
          "La Kombi brasileña evolucionó a su manera: durante años mezcló el frente de la T2 con la parte trasera de la T1, y al final pasó a un motor 1.4 enfriado por agua, siempre con caja de cuatro marchas. Para despedirla, Volkswagen hizo la Last Edition de 2013, bicolor celeste y blanca, primero anunciada en 600 unidades y finalmente ampliada a 1.200.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Qué revisar antes de comprar",
        items: [
          "Óxido, siempre óxido: los últimos 15 centímetros de toda la carrocería, los largueros del chasis y sus soportes delanteros y traseros, los pasarruedas, el piso de la cabina y la zona del parabrisas. Es el punto que decide si una Kombi es una buena compra o un pozo sin fondo.",
          "Reparaciones mal hechas: masilla, chapas superpuestas y pintura que se agrieta. Llevá un imán y mirá por debajo.",
          "Motor enfriado por aire: pérdidas de aceite, temperatura, ruido de válvulas y, sobre todo, que no le falten las chapas deflectoras del enfriamiento.",
          "Caja, frenos y tren delantero: juego en la dirección, bujes y crucetas.",
          "Originalidad: en las T1, sobre todo las Samba, abundan las réplicas y las conversiones. Verificá el número de chasis y la documentación.",
          "Instalación eléctrica: es simple, pero los cables viejos y las modificaciones caseras causan fallas.",
        ],
      },
      {
        tipo: "texto",
        titulo: "¿Cuál elegir?",
        parrafos: [
          "La T1, y sobre todo la Samba, es la más buscada y la más cara. Una T2 alemana es más cómoda y práctica para usar. La Kombi brasileña es la más fácil de encontrar en la Argentina, con repuestos accesibles; las últimas con motor 1.4 a agua son las más fáciles de usar todos los días, y las Last Edition ya nacieron como pieza de colección.",
        ],
      },
    ],
    fuentes: [
      { titulo: "Band — Kombi Last Edition, la serie que marcó el fin de una era", url: "https://www.band.com.br/bandmotor/kombi-last-edition-a-serie-especial-que-marcou-o-fim-de-uma-era" },
      { titulo: "Gazeta SP — Volkswagen Kombi en Brasil: historia y fin", url: "https://www.gazetasp.com.br/automotor/volkswagen-kombi-no-brasil-historia-evolucao-e-fim-de-uma-lenda-automotiva/" },
      { titulo: "Autoo — 60 años de la Kombi en Brasil", url: "https://www.autoo.com.br/2-de-setembro-de-2017-a-kombi-celebra-60-anos-no-brasil/" },
      { titulo: "Motor1 — VW Kombi: hace 10 años salió la última T2", url: "https://de.motor1.com/features/701682/vw-kombi-letzter-t2-2013/" },
      { titulo: "Honest John Classics — Volkswagen T1 buying guide", url: "https://classics.honestjohn.co.uk/reviews/volkswagen/type-2-kombicamper-split-screen/" },
      { titulo: "Classics World — Volkswagen Camper T1 y T2 buyer's guide", url: "https://classicsworld.co.uk/guides/volkswagen-camper-t1-t2-buyers-guide" },
      { titulo: "Just Kampers — VW Bay Window buyer's guide", url: "https://www.justkampers.com/buyers-guides/vw-bay-window-buyers-guide" },
      { titulo: "Heritage Parts Centre — VW Type 2 Bay buying guide", url: "https://www.heritagepartscentre.com/uk/blog/vw-type-2-bay-buying-guide.html" },
    ],
    modelo: { marca: "Volkswagen", modelos: ["Kombi T1", "Kombi T2", "Kombi T3", "Kombi pickup / doble cabina"] },
  },
  {
    slug: "seguros-para-clasicos",
    titulo: "Cómo asegurar un auto clásico",
    kicker: "Guía práctica",
    resumen:
      "Varias aseguradoras argentinas tienen planes pensados para clásicos y autos de colección, con coberturas adaptadas a un uso ocasional.",
    descripcionSeo:
      "Seguros para autos clásicos y de colección en Argentina: cómo funcionan, qué compañías tienen planes específicos y qué preguntar antes de contratar.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/AutoCl%C3%A1sica_2026_-_17.jpg/1280px-AutoCl%C3%A1sica_2026_-_17.jpg",
      alt: "Autos clásicos expuestos en AutoClásica 2026",
      pie: "AutoClásica 2026, en el Hipódromo de San Isidro.",
      autor: "Just a Man",
      licencia: "CC BY 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:AutoCl%C3%A1sica_2026_-_17.jpg",
      ancho: 1280,
      alto: 960,
    },
    secciones: [
      {
        tipo: "lista",
        titulo: "Cómo funcionan",
        items: [
          "Están pensados para un uso limitado: cubren el auto en salidas, exposiciones, encuentros y competencias, más que en el uso diario.",
          "La cobertura va asociada al vehículo, no a un conductor.",
          "Algunos planes incluyen una inspección del auto por especialistas antes de emitir la póliza.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Planes para clásicos en el mercado",
        items: [
          "El Comercio Seguros — Plan Autos Clásicos: para autos de más de 25 años. Responsabilidad civil, robo, incendio y destrucción total, con asistencia en el Mercosur y Chile.",
          "Seguro Clásico: especialista en clásicos, antiguos y de colección, con coberturas desde responsabilidad civil hasta todo riesgo.",
          "Swiss Medical Seguros — Plan Auto Clásico: responsabilidad civil, terceros y cobertura de incendio o robo en el garage, con inspección por especialistas.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Antes de contratar",
        items: [
          "Preguntá cómo se fija el valor del auto en caso de siniestro y si aceptan una tasación.",
          "Revisá qué usos quedan cubiertos (traslados, encuentros, rallies de regularidad) y si hay límites.",
          "Tené a mano título, cédula y fotos actuales del auto.",
        ],
      },
    ],
    aviso:
      "Información orientativa recopilada de fuentes públicas. Las condiciones cambian: consultá siempre las coberturas directamente con cada aseguradora.",
    fuentes: [
      {
        titulo: "ComparaEnCasa — Compañías que aseguran autos de colección (actualizado en septiembre de 2026)",
        url: "https://www.comparaencasa.com/seguros-de-auto/companias-aseguran-autos-de-coleccion/",
      },
    ],
  },
  {
    slug: "calendario-rallies-encuentros-clasicos-2027",
    titulo: "Calendario 2027 de rallies y encuentros de autos clásicos en Argentina",
    tituloSeo: "Calendario 2027 de rallies y encuentros de autos clásicos en Argentina",
    kicker: "Guía práctica · Agenda 2027",
    resumen:
      "Los grandes rallies de regularidad y las exposiciones de clásicos del país, provincia por provincia, con la época del año en que se hacen y lo que se sabe de la edición 2027.",
    descripcionSeo:
      "Rally de las Bodegas, Recoleta-Tigre, Gran Premio Argentino Histórico, Autoclásica, 1000 Millas Sport: cuándo y dónde se hacen los grandes eventos de clásicos en 2027.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/AutoCl%C3%A1sica_2026_-_17.jpg/1280px-AutoCl%C3%A1sica_2026_-_17.jpg",
      alt: "Autos clásicos expuestos en AutoClásica 2026",
      pie: "AutoClásica 2026, en el Hipódromo de San Isidro.",
      autor: "Just a Man",
      licencia: "CC BY 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:AutoCl%C3%A1sica_2026_-_17.jpg",
      ancho: 1280,
      alto: 960,
    },
    cifras: [
      { valor: "3", etiqueta: "rallies de la Triple Corona" },
      { valor: "+1.100", etiqueta: "vehículos en Autoclásica 2026" },
      { valor: "4", etiqueta: "provincias en el GP Histórico 2026" },
    ],
    secciones: [
      {
        tipo: "texto",
        titulo: "Cómo leer este calendario",
        parrafos: [
          "Ninguno de los grandes eventos anunció todavía sus fechas 2027. Indicamos la época en que se hicieron las últimas ediciones, que suele repetirse de un año al otro, y actualizamos cada ficha apenas el organizador confirma la fecha.",
          "Los encuentros con fecha ya confirmada (exposiciones de clubes, juntadas mensuales, encuentros de pueblo) están en la agenda de eventos de Lasclasicas, provincia por provincia.",
        ],
      },
      {
        tipo: "fichas",
        titulo: "Verano y otoño",
        fichas: [
          {
            nombre: "Rally de las Bodegas",
            zona: "Mendoza · mediados de marzo · fecha 2027 a confirmar",
            texto:
              "Tres días de regularidad por los caminos del vino, con largada y llegada en el Park Hyatt de Mendoza. Unos 80 autos sport fabricados hasta 1981; forma parte del calendario de la Vendimia y de la Triple Corona. Última edición: 12 al 14 de marzo de 2026.",
          },
          {
            nombre: "Gran Premio Recoleta-Tigre",
            zona: "Buenos Aires · mediados de mayo · fecha 2027 a confirmar",
            texto:
              "Recreación de la primera carrera en ruta abierta de Sudamérica (1906), con autos y motos de 1906 a 1936, entre Plaza Francia, San Isidro y el Museo de Arte de Tigre. Organiza el Club de Automóviles Clásicos con el ACA. La edición 2026, la de los 120 años, se corrió a mediados de mayo.",
          },
        ],
      },
      {
        tipo: "fichas",
        titulo: "Invierno y primavera",
        fichas: [
          {
            nombre: "Gran Premio Argentino Histórico (ACA)",
            zona: "Varias provincias · septiembre · fecha 2027 a confirmar",
            texto:
              "La prueba de regularidad más importante del país: una caravana de clásicos que recorre varias provincias durante casi una semana, con largada frente a la sede del ACA en Palermo. En 2026 (XXIII edición) unió Buenos Aires, Córdoba, Catamarca y San Juan, con largada el 18 de septiembre; en 2025 fue rumbo a Iguazú.",
          },
          {
            nombre: "Autoclásica",
            zona: "San Isidro, Buenos Aires · octubre · fecha 2027 a confirmar",
            texto:
              "La mayor exposición de autos y motos de colección de Sudamérica, en los jardines del Hipódromo de San Isidro. En 2026 se hizo del 9 al 12 de octubre, de 10 a 18 h, con más de 1.100 vehículos, autojumble y clubes de marca de todo el país.",
          },
          {
            nombre: "1000 Millas Sport",
            zona: "Bariloche, Río Negro · fines de noviembre · fecha 2027 a confirmar",
            texto:
              "Rally de regularidad para autos sport por los caminos de la Patagonia andina, última fecha de la Triple Corona. La edición 2026 se corrió del 25 al 29 de noviembre.",
          },
        ],
      },
      {
        tipo: "fichas",
        titulo: "Rallies y campeonatos provinciales",
        fichas: [
          {
            nombre: "Rally de la Montaña",
            zona: "Córdoba y San Luis · fecha 2027 a confirmar",
            texto:
              "Organizado por el Club Córdoba Clásicos & Sport, recorre las sierras en tres etapas y pasa por los autódromos de Potrero de los Funes, Oscar Cabalén y Berta. Es la segunda pata de la Triple Corona.",
          },
          {
            nombre: "Rallies de regularidad de Santa Fe",
            zona: "Provincia de Santa Fe · todo el año",
            texto:
              "Los clubes santafesinos de clásicos arman una agenda propia de rallies de regularidad de un día y encuentros en distintas localidades, como el de Pilar (departamento Las Colonias).",
          },
        ],
        nota: "¿Organizás un encuentro o un rally? Publicalo gratis en la agenda de Lasclasicas para que aparezca en este calendario.",
      },
    ],
    aviso:
      "Fechas 2027 sin confirmar: indicamos la época de las últimas ediciones. Verificá siempre con el organizador antes de viajar.",
    fuentes: [
      { titulo: "FIVA — Rally de las Bodegas 2026", url: "https://www.fiva.org/en/event/1051" },
      { titulo: "Gobierno de Mendoza — Rally de las Bodegas", url: "https://www.mendoza.gov.ar/prensa/vuelven-a-mendoza-los-mejores-autos-clasicos/" },
      { titulo: "ACA — Gran Premio Recoleta-Tigre 2026 (comunicado del 18 de mayo de 2026)", url: "https://www.aca.org.ar/prensa/ACA-6-180526.pdf" },
      { titulo: "ACA — Presentación del XXIII Gran Premio Argentino Histórico", url: "https://www.aca.org.ar/prensa/ACA-13-010726.pdf" },
      { titulo: "El Ancasti — Arranca el 23° GP Argentino Histórico", url: "https://www.elancasti.com.ar/edicion-impresa/desde-el-aca-arranca-el-23-gp-argentino-historico-n621873" },
      { titulo: "16 Válvulas — Autoclásica 2026", url: "https://www.16valvulas.com.ar/?p=249431" },
      { titulo: "InfoNegocios — Rally de la Montaña", url: "https://infonegocios.info/default/el-rally-de-la-montana-recorre-caminos-de-san-luis-y-cordoba-larga-el-jueves-desde-potrero-de-los-funes" },
      { titulo: "El Litoral — Rally de Regularidad de Pilar", url: "https://www.ellitoral.com/regionales/rally-autosclasicos-pilar-santafesino_0_hJo9b4AbgA.amp.html" },
    ],
  },
];

export const LUGARES: Articulo[] = [
  {
    slug: "potrero-de-los-funes",
    titulo: "Circuito de Potrero de los Funes",
    kicker: "Lugares míticos · San Luis",
    resumen:
      "Un circuito que daba la vuelta completa a un lago entre las sierras de San Luis. Recibió al mundial de GT y a las grandes categorías argentinas y, aunque hoy está desarmado, los clásicos siguen largando desde sus boxes.",
    tituloSeo: "Circuito de Potrero de los Funes: 6,27 km alrededor del lago, historia y trazado",
    descripcionSeo:
      "El circuito de Potrero de los Funes (San Luis) medía 6,27 km alrededor del lago. Su historia: FIA GT, TC2000, Turismo Carretera, el desarme de 2024 y el Rally de la Montaña.",
    cifras: [
      { valor: "6,27 km", etiqueta: "de trazado (2008–2018)" },
      { valor: "3", etiqueta: "visitas del campeonato FIA GT" },
      { valor: "2:14.173", etiqueta: "récord de vuelta (Corvette C6.R, 2011)" },
      { valor: "940 m", etiqueta: "de altura" },
    ],
    secciones: [
      {
        tipo: "lista",
        titulo: "Datos clave",
        items: [
          "Longitud: 6,27 km en el trazado de 2008–2018. El primer circuito, de 1978, medía 6,2 km.",
          "Ubicación: rodea el embalse de Potrero de los Funes, a unos 20 km de la ciudad de San Luis y a 940 m de altura.",
          "Récord de vuelta: 2:14.173, de un Corvette C6.R en el FIA GT de 2011.",
          "Estado actual: la última carrera fue en 2018 y el desarme empezó en febrero de 2024.",
        ],
      },
      {
        tipo: "texto",
        titulo: "Una pista alrededor del lago",
        parrafos: [
          "El circuito rodeaba por completo el embalse de Potrero de los Funes, a unos 20 km de la ciudad de San Luis. La costanera se convertía en pista: curvas encadenadas, subidas, bajadas y las sierras como tribuna natural. Por su diseño y su paisaje llegó a ser considerado uno de los circuitos más lindos del país.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/9/97/Lago_Embalse_Potrero_de_los_Funes.jpg",
          alt: "El embalse de Potrero de los Funes, con las sierras de fondo",
          pie: "El embalse de Potrero de los Funes, que el circuito rodeaba.",
          autor: "ViviPotreroCommon",
          licencia: "CC BY-SA 3.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Lago_Embalse_Potrero_de_los_Funes.jpg",
          ancho: 1200,
          alto: 676,
        },
      },
      {
        tipo: "imagen",
        titulo: "El trazado",
        fondoClaro: true,
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Potrero_de_los_Funes_Circuit_(Argentina)_track_map.svg",
          alt: "Plano del circuito de Potrero de los Funes alrededor del lago, con sus 23 curvas numeradas",
          pie: "Datos de 2009: en negro, el recorrido de la reapertura de 2008; en rojo punteado, el original.",
          autor: "Will Pittenger",
          etiqueta: "Plano",
          licencia: "CC BY-SA 3.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Potrero_de_los_Funes_Circuit_(Argentina)_track_map.svg",
          ancho: 1424,
          alto: 982,
        },
      },
      {
        tipo: "linea",
        titulo: "Historia",
        hitos: [
          { anio: "1978", texto: "Se inaugura el primer trazado, de 6,2 km, con fechas de Turismo Carretera y Turismo Nacional." },
          { anio: "1987", texto: "En agosto, después de una fecha de Turismo Carretera marcada por accidentes graves, el circuito queda abandonado." },
          {
            anio: "2008",
            texto:
              "Reabre en noviembre, renovado y llevado a 6,27 km. Recibe al Campeonato FIA GT: los belgas Bert Longin y Anthony Kumpen ganan las 2 Horas de San Luis con un Saleen S7R. En TC2000 gana José María López.",
          },
          { anio: "2009", texto: "Llegan el Turismo Carretera y el Gran Premio Coronación del TC2000." },
          {
            anio: "2010–2011",
            texto:
              "Vuelve el mundial FIA GT1. En 2011, Yelmer Buurman marca el récord del trazado: 2:14.173 con un Chevrolet Corvette C6.R.",
          },
          { anio: "2013–2018", texto: "Top Race V6, Súper TC2000 y Turismo Nacional. La última carrera se corre en 2018." },
          { anio: "2024", texto: "En febrero, después de años sin uso, empieza el desarme del circuito." },
        ],
      },
      {
        tipo: "texto",
        titulo: "Los clásicos siguen pasando",
        parrafos: [
          "Aunque ya no hay carreras, Potrero de los Funes sigue en el mapa de los autos clásicos. El Rally de la Montaña, una prueba de regularidad para clásicos organizada por el Club de Autos Clásicos 5C y Claramunt Garage, larga desde los boxes del viejo circuito. Su 14ª edición, en septiembre de 2024, reunió a 47 tripulaciones en un recorrido por rutas de San Luis y Córdoba.",
        ],
        imagen: {
          src: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Vista_sierras_Potrero_de_los_Funes.jpg",
          alt: "Pinos y sierras en Potrero de los Funes",
          pie: "Las sierras de Potrero de los Funes.",
          autor: "ViviPotreroCommon",
          licencia: "CC BY-SA 3.0",
          licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
          fuenteUrl: "https://commons.wikimedia.org/wiki/File:Vista_sierras_Potrero_de_los_Funes.jpg",
          ancho: 1200,
          alto: 389,
        },
      },
      {
        tipo: "lista",
        titulo: "Encuentros de clásicos en San Luis",
        items: [
          "Rally de la Montaña (septiembre): regularidad para clásicos con largada en los boxes del circuito, organizado por el Club de Autos Clásicos 5C y Claramunt Garage.",
          "Encuentro de Clásicos de La Punta (octubre): su 5ª edición, el 17 de octubre de 2026, convocó a unos 200 autos y motos clásicos de San Luis, Córdoba, Mendoza y Buenos Aires, con entrada libre, patio gastronómico y feria de emprendedores.",
          "Caravana de clásicos desde Juana Koslay (septiembre): su 2ª edición, en 2024, convocó a unos 220 vehículos en un recorrido de 90 km por el dique San Roque, Potrero de los Funes y El Trapiche.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Cómo llegar",
        items: [
          "Potrero de los Funes está a unos 20 km de la ciudad de San Luis; se llega por la Avenida del Circuito.",
          "El pueblo está a unos 940 m de altura, junto al embalse que el circuito rodeaba.",
        ],
      },
      {
        tipo: "fichas",
        titulo: "Dónde dormir",
        fichas: [
          {
            nombre: "Hotel Potrero de los Funes",
            zona: "A orillas del lago",
            texto:
              "En la Ruta 18 km 16, Circuito del Lago. Tiene 116 habitaciones, entre ellas suites flotantes sobre el agua, y abrió en enero de 1985, en la época del primer circuito.",
            enlace: { url: "https://hotelpotrero.sanluis.gov.ar", texto: "Sitio oficial" },
          },
          {
            nombre: "Cabañas, hosterías y campings",
            zona: "Alrededor del lago",
            texto: "La guía Welcome Argentina reúne unas 80 opciones en Potrero de los Funes, en su mayoría complejos de cabañas.",
            enlace: { url: "https://www.welcomeargentina.com/potrero-de-los-funes/alojamientos.html", texto: "Ver el listado" },
          },
          {
            nombre: "Hoteles en la ciudad de San Luis",
            zona: "A unos 20 km",
            texto:
              "En el centro, sobre la avenida Presidente Illia, están el Hotel Quintana, el Hotel Aiello, el Gran Hotel San Luis Gold y el Premium Tower Suites, entre otros.",
            enlace: { url: "https://www.welcomeargentina.com/sanluis/alojamientos.html", texto: "Ver el listado" },
          },
        ],
        nota: "Información orientativa: consultá tarifas y disponibilidad directamente con cada alojamiento. En las fechas de los encuentros conviene reservar con anticipación.",
      },
    ],
    fuentes: [
      { titulo: "Wikipedia — Potrero de los Funes Circuit", url: "https://en.wikipedia.org/wiki/Potrero_de_los_Funes_Circuit" },
      { titulo: "Motor Sport Magazine — San Luis", url: "https://www.motorsportmagazine.com/database/circuits/san-luis/" },
      {
        titulo: "Billiken — Potrero de los Funes, el pueblo que convivió con un circuito",
        url: "https://billiken.lat/mi-pais/potrero-de-los-funes-el-pueblo-de-argentina-que-convivio-con-un-circuito-de-carreras/",
      },
      {
        titulo: "Vía País — 14° Rally de la Montaña",
        url: "https://viapais.com.ar/san-luis/1250846-este-jueves-empieza-el-14o-rally-de-la-montana-en-potrero-de-los-funes/",
      },
      { titulo: "Argentina.travel — Circuito callejero de Potrero de los Funes", url: "https://www.argentina.travel/actividades/circuito-callejero-de-potrero-de-los-funes" },
      {
        titulo: "Agencia de Noticias San Luis — 5ª edición del encuentro de autos y motos clásicos de La Punta (2026)",
        url: "https://agenciasanluis.com/2026/10/16/1221236-la-punta-invita-a-vivir-la-quinta-edicion-del-gran-encuentro-de-autos-y-motos-clasicos/",
      },
      {
        titulo: "Radio Popular San Luis — Vuelven los autos clásicos a San Luis (2024)",
        url: "https://www.radiopopularsanluis.com.ar/provincia/vuelven-los-autos-clasicos-a-san-luis.htm",
      },
      {
        titulo: "Cadena 3 — El Hotel Potrero de los Funes celebra 40 años (2025)",
        url: "https://www.cadena3.com/noticia/viva-la-radio/el-hotel-potrero-de-los-funes-celebra-40-anos-de-excelencia-en-servicios_404142",
      },
      { titulo: "Welcome Argentina — Hotel Potrero de los Funes", url: "https://www.welcomeargentina.com/potrerodelosfunes/hotel-potrero-de-los-funes.html" },
      {
        titulo: "Universidad Nacional de San Luis — Listado de hoteles de la ciudad (2025)",
        url: "https://jadicc2025.unsl.edu.ar/docs/Listado-Hoteles-San%20Luis_JADICC_2025.pdf",
      },
    ],
    mapa: { lat: -33.2303, lon: -66.2325, delta: 0.035 },
    provincia: "San Luis",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Ciudad_de_Potrero_de_los_Funes.jpg",
      alt: "Vista panorámica del pueblo de Potrero de los Funes entre las sierras de San Luis",
      pie: "Potrero de los Funes, entre las sierras de San Luis.",
      autor: "ViviPotreroCommon",
      licencia: "CC BY-SA 3.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Ciudad_de_Potrero_de_los_Funes.jpg",
      ancho: 1200,
      alto: 276,
    },
  },
  {
    slug: "balcarce-fangio",
    titulo: "Balcarce, la tierra de Fangio",
    kicker: "Lugares míticos · Buenos Aires",
    resumen:
      "La ciudad natal de Juan Manuel Fangio reúne el museo de automovilismo más importante del país y un autódromo entre las sierras que, después de quince años, volvió a recibir carreras nacionales.",
    tituloSeo: "Balcarce: Museo Fangio y Autódromo Juan Manuel Fangio",
    descripcionSeo:
      "Balcarce y Juan Manuel Fangio: el Museo Fangio, el Autódromo Juan Manuel Fangio y su reapertura en 2026, y la casa natal del quíntuple campeón.",
    cifras: [
      { valor: "5", etiqueta: "títulos mundiales de Fórmula 1 de Fangio" },
      { valor: "1986", etiqueta: "inauguración del Museo Fangio" },
      { valor: "4,59 km", etiqueta: "de trazado del autódromo" },
      { valor: "1972", etiqueta: "inauguración del autódromo" },
    ],
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Maserati_300_S_%28Museo_Fangio%29.jpg/1280px-Maserati_300_S_%28Museo_Fangio%29.jpg",
      alt: "Maserati 300 S en el Museo Juan Manuel Fangio de Balcarce",
      pie: "Maserati 300 S en el Museo Fangio de Balcarce.",
      autor: "Mrtngrsbch",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Maserati_300_S_(Museo_Fangio).jpg",
      ancho: 1280,
      alto: 960,
    },
    secciones: [
      {
        tipo: "texto",
        titulo: "El Museo Fangio",
        parrafos: [
          "Juan Manuel Fangio nació en Balcarce en 1911 y fue cinco veces campeón del mundo de Fórmula 1 (1951 y de 1954 a 1957). Su museo se inauguró el 22 de noviembre de 1986, en el edificio de 1906 que había sido la municipalidad, en la esquina de Dardo Rocha y Mitre.",
          "El recorrido baja por una rampa a lo largo de tres niveles, con unos 55 vehículos en exhibición: autos de Turismo Carretera, de Fórmula 1 y de sport. La estrella está en el último piso: el Mercedes-Benz W196, la «Flecha de Plata».",
        ],
      },
      {
        tipo: "texto",
        titulo: "El Autódromo Juan Manuel Fangio",
        parrafos: [
          "Inaugurado el 16 de enero de 1972, el autódromo está en la sierra La Barrosa, muy cerca del centro, con vistas panorámicas sobre la ciudad. Su trazado completo mide 4,59 km. Allí corrieron el Turismo Carretera, el TC2000 y el Turismo Nacional.",
          "Después del accidente fatal de Guido Falaschi en 2011, las grandes categorías dejaron de visitarlo. La Provincia de Buenos Aires financió su puesta a punto, y el 26 y 27 de septiembre de 2026 el TC Pick Up marcó la vuelta de las carreras nacionales.",
        ],
      },
      {
        tipo: "lista",
        titulo: "Para visitar",
        items: [
          "Museo Fangio: Dardo Rocha y Mitre, en el centro de Balcarce. Consultá horarios y entradas en su sitio oficial.",
          "Casa natal de Fangio: calle 13 nº 321. Se puede ver la fachada, señalada con una placa; el interior no se visita.",
          "Autódromo: Suipacha y calle 63, a pocos minutos del centro.",
          "Balcarce está a menos de una hora de Mar del Plata: se combina fácil con una escapada a la costa.",
        ],
      },
    ],
    aviso: "Horarios y actividades cambian: consultá siempre las fuentes oficiales antes de viajar.",
    fuentes: [
      { titulo: "Museo Juan Manuel Fangio — sitio oficial", url: "https://www.museofangio.com" },
      { titulo: "La Nación — Qué hay para ver en el Museo Fangio (2024)", url: "https://www.lanacion.com.ar/autos/que-hay-para-ver-en-el-museo-fangio-en-balcarce-una-visita-para-conocer-de-cerca-la-historia-del-nid20072024/" },
      { titulo: "Wikipedia — Autódromo Juan Manuel Fangio", url: "https://en.wikipedia.org/wiki/Aut%C3%B3dromo_Juan_Manuel_Fangio" },
      { titulo: "Welcome Argentina — Autódromo Fangio", url: "https://www.welcomeargentina.com/balcarce/autodromo-fangio.html" },
      { titulo: "Infozona — Las TC Pick Up llegan a Balcarce (2026)", url: "https://www.infozona.com.ar/tc-pick-up-balcarce-2026/" },
    ],
    mapa: { lat: -37.862, lon: -58.262, delta: 0.03 },
    provincia: "Buenos Aires",
  },
  {
    slug: "museos-del-automovil",
    titulo: "Museos del automóvil en la Argentina",
    kicker: "Lugares míticos · Todo el país",
    resumen:
      "De la Flecha de Plata de Fangio en Balcarce al primer auto patentado del país en Palermo, pasando por un museo dedicado al Fitito: seis museos para recorrer la historia del automóvil argentino.",
    tituloSeo: "Museos del automóvil en Argentina: 6 para visitar",
    descripcionSeo:
      "Museos del automóvil en la Argentina: Museo Fangio, Museo del ACA, Termas de Río Hondo, Museo del Fitito, Maipú y Luján. Qué ver en cada uno y dónde están.",
    portada: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Museo_del_Automovil%2C_Villa_Real%2C_Buenos_Aires.jpg/1280px-Museo_del_Automovil%2C_Villa_Real%2C_Buenos_Aires.jpg",
      alt: "Autos clásicos en el Museo del Automóvil de Villa Real, Buenos Aires",
      pie: "Museo del Automóvil de Villa Real, Buenos Aires.",
      autor: "Roberto Fiadone",
      licencia: "CC BY-SA 4.0",
      licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.es",
      fuenteUrl: "https://commons.wikimedia.org/wiki/File:Museo_del_Automovil,_Villa_Real,_Buenos_Aires.jpg",
      ancho: 1280,
      alto: 958,
    },
    secciones: [
      {
        tipo: "fichas",
        titulo: "Seis museos para visitar",
        fichas: [
          {
            nombre: "Museo Juan Manuel Fangio",
            zona: "Balcarce · Buenos Aires",
            texto:
              "Inaugurado en 1986 en la antigua municipalidad, reúne unos 55 vehículos en tres niveles. La estrella: el Mercedes-Benz W196, la «Flecha de Plata».",
            enlace: { url: "https://www.museofangio.com", texto: "Sitio oficial" },
          },
          {
            nombre: "Museo del Automóvil Club Argentino",
            zona: "Palermo · CABA",
            texto:
              "En la sede del ACA, Av. del Libertador 1850. Un Daimler de 1892, la Ferrari 166 de Fangio, el Brabham de Reutemann y la patente nº 1 del país.",
            enlace: {
              url: "https://turismo.buenosaires.gob.ar/es/otros-establecimientos/museo-del-autom%C3%B3vil-club-argentino",
              texto: "Más información",
            },
          },
          {
            nombre: "Museo del Automóvil de Termas de Río Hondo",
            zona: "Termas de Río Hondo · Santiago del Estero",
            texto:
              "Dentro del autódromo internacional, frente al embalse. Abierto en 2012, con seis salas: Fórmula 1, Turismo Carretera, autos históricos, Espacio Fangio, industria nacional y motos clásicas.",
            enlace: { url: "https://www.welcomeargentina.com/termasderiohondo/museo-del-automovil-en-rio-hondo.html", texto: "Más información" },
          },
          {
            nombre: "Museo del Fitito",
            zona: "Tres de Febrero · Buenos Aires",
            texto:
              "El primer museo del mundo dedicado al Fiat 600 abrió en noviembre de 2023, con una caravana de más de 600 Fititos. Versiones, publicidades de época y repuestos donados por los fanáticos.",
            enlace: { url: "https://noticias.autocosmos.com.ar/2023/11/08/con-mas-de-600-fiat-600-se-abrio-al-publico-el-museo-del-fitito", texto: "Más información" },
          },
          {
            nombre: "Museo del Automóvil y del Ayer",
            zona: "Maipú · Mendoza",
            texto:
              "En el Salón Centenario de la ex Bodega Giol, Ozamis 1040. Autos desde un Star de 1909 hasta clásicos argentinos de los 70, con un taller mecánico de época.",
            enlace: { url: "https://www.mendoza.gov.ar/prensa/museo-del-automovil-continua-la-muestra-de-autos-antiguos/", texto: "Más información" },
          },
          {
            nombre: "Museo del Transporte (Complejo Udaondo)",
            zona: "Luján · Buenos Aires",
            texto:
              "Carruajes del siglo XIX, la locomotora La Porteña de 1857 y el hidroavión Plus Ultra: para entender cómo se movían los argentinos antes del auto.",
            enlace: { url: "https://www.gba.gob.ar/cultura/noticias/el_complejo_udaondo_presenta_su_agenda_para_el_verano", texto: "Más información" },
          },
        ],
        nota: "Horarios, entradas y aperturas cambian: consultá siempre a cada museo antes de ir.",
      },
    ],
    fuentes: [
      { titulo: "La Nación — Qué hay para ver en el Museo Fangio (2024)", url: "https://www.lanacion.com.ar/autos/que-hay-para-ver-en-el-museo-fangio-en-balcarce-una-visita-para-conocer-de-cerca-la-historia-del-nid20072024/" },
      { titulo: "Turismo Buenos Aires — Museo del Automóvil Club Argentino", url: "https://turismo.buenosaires.gob.ar/es/otros-establecimientos/museo-del-autom%C3%B3vil-club-argentino" },
      { titulo: "Welcome Argentina — Museo del Automóvil en Río Hondo", url: "https://www.welcomeargentina.com/termasderiohondo/museo-del-automovil-en-rio-hondo.html" },
      { titulo: "Autocosmos — Se abrió al público el Museo del Fitito (2023)", url: "https://noticias.autocosmos.com.ar/2023/11/08/con-mas-de-600-fiat-600-se-abrio-al-publico-el-museo-del-fitito" },
      { titulo: "Gobierno de Mendoza — Museo del Automóvil (2013)", url: "https://www.mendoza.gov.ar/prensa/museo-del-automovil-continua-la-muestra-de-autos-antiguos/" },
      { titulo: "Exhibitist — Museo del Transporte, Complejo Udaondo (2018)", url: "https://exhibitist.net/2018/06/15/lujan-complejo-museografico-provincial-enrique-udaondo-museo-del-transporte-enrique-udaondo-provincial-museum-complex-museum-of-transport/" },
    ],
  },
];

export const guiaPorSlug = (slug: string) => GUIAS.find((g) => g.slug === slug);
export const lugarPorSlug = (slug: string) => LUGARES.find((l) => l.slug === slug);
