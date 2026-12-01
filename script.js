"use strict";

/* ==========================================================================
   DATOS OFICIALES DE LAS 15 ENCUESTAS (BARRIO PUERTO, VALPARAÍSO)
   ========================================================================== */
const TOTAL_ENCUESTAS = 15;

const datosSectores = {
  serrano: {
    nombre: 'Calle Serrano',
    tipo: 'CALLE DE VALPARAÍSO',
    tipoGeom: 'calle',
    color: '#F17149',
    contencion: 15,
    cruce: 0,
    apertura: 0,
    enfoque: { x: 722, y: 528, zoom: 2.25 },
    descripcion: '15 de 15 personas perciben contención absoluta. La marcada verticalidad de los edificios de 4 a 5 pisos y el perfil angosto de la calzada producen una fuerte sensación de resguardo, densidad y cobijo urbano continuo.'
  },
  cochrane: {
    nombre: 'Calle Cochrane',
    tipo: 'CALLE DE VALPARAÍSO',
    tipoGeom: 'calle',
    color: '#DA7C5F',
    contencion: 13,
    cruce: 0,
    apertura: 2,
    enfoque: { x: 814, y: 488, zoom: 2.35 },
    descripcion: '13 de 15 personas (86,7%) perciben contención y 2 de 15 (13,3%) apertura.'
  },
  blanco: {
    nombre: 'Calle Blanco',
    tipo: 'CALLE DE VALPARAÍSO',
    tipoGeom: 'calle',
    color: '#F17149',
    contencion: 15,
    cruce: 0,
    apertura: 0,
    enfoque: { x: 902, y: 386, zoom: 2.35 },
    descripcion: '15 de 15 personas (100%) perciben contención absoluta.'
  },
  errazuriz: {
    nombre: 'Avenida Errázuriz',
    tipo: 'AVENIDA COSTERA',
    tipoGeom: 'calle',
    color: '#AA918A',
    contencion: 9,
    cruce: 0,
    apertura: 6,
    enfoque: { x: 1166, y: 511, zoom: 2.10 },
    descripcion: '9 de 15 personas (60%) perciben contención y 6 de 15 (40%) apertura.'
  },
  sotomayor: {
    nombre: 'Plaza Sotomayor',
    tipo: 'GRAN EXPLANADA CÍVICA',
    tipoGeom: 'area',
    color: '#63B1C9',
    contencion: 3,
    cruce: 0,
    apertura: 12,
    enfoque: { x: 929, y: 776, zoom: 2.3 },
    guias: [
      [[988, 684], [1042, 772]],
      [[1042, 772], [869, 895]],
      [[869, 895], [817, 755]],
      [[817, 755], [988, 684]]
    ],
    descripcion: '12 de 15 personas (80%) perciben apertura y 3 de 15 (20%) contención.'
  },
  monumento: {
    nombre: 'Monumento a los Héroes de Iquique',
    tipo: 'EXPLANADA CONMEMORATIVA',
    tipoGeom: 'area',
    color: '#86A1A9',
    contencion: 6,
    cruce: 0,
    apertura: 9,
    enfoque: { x: 1066, y: 696, zoom: 2.65 },
    guias: [
      [[1085, 633], [1131, 706]],
      [[1131, 706], [1048, 759]],
      [[1048, 759], [1001, 686]],
      [[1001, 686], [1085, 633]]
    ],
    descripcion: '9 de 15 personas (60%) perciben apertura y 6 de 15 (40%) contención.'
  },
  muelle: {
    nombre: 'Muelle Prat',
    tipo: 'BORDE COSTERO Y EMBARCADERO',
    tipoGeom: 'area',
    color: '#3FC2E9',
    contencion: 0,
    cruce: 0,
    apertura: 15,
    enfoque: { x: 1230, y: 530, zoom: 2.3 },
    guias: [
      [[1195, 550], [1215, 610]]
    ],
    descripcion: '15 de 15 personas (100%) perciben apertura absoluta.'
  },
  echaurren: {
    nombre: 'Plaza Echaurren',
    tipo: 'PLAZA HISTÓRICA',
    tipoGeom: 'area',
    color: '#7BA7B4',
    contencion: 5,
    cruce: 0,
    apertura: 10,
    enfoque: { x: 637, y: 263, zoom: 2.65 },
    guias: [
      [[535, 263], [566, 330]],
      [[566, 330], [735, 269]],
      [[735, 269], [714, 190]],
      [[714, 190], [535, 263]]
    ],
    descripcion: '10 de 15 personas (66,7%) perciben apertura y 5 de 15 (33,3%) contención.'
  },
  // Sectores reales de ARGENTINA (Barrio Puerto, Buenos Aires — 10 encuestas)
  arg_calle1: {
    pais: 'argentina',
    total: 10,
    nombre: 'Avenida Alicia Moreau de Justo',
    tipo: 'AVENIDA DE BUENOS AIRES',
    tipoGeom: 'calle',
    color: '#86A1A9',
    contencion: 4,
    cruce: 0,
    apertura: 6,
    enfoque: { x: 950, y: 326, zoom: 1.85 },
    descripcion: '6 de 10 personas (60%) perciben apertura y 4 de 10 (40%) contención.'
  },
  arg_calle2: {
    pais: 'argentina',
    total: 10,
    nombre: 'Avenida Ing. Huergo',
    tipo: 'AVENIDA DE BUENOS AIRES',
    tipoGeom: 'calle',
    color: '#AA918A',
    contencion: 6,
    cruce: 0,
    apertura: 4,
    enfoque: { x: 952, y: 415, zoom: 1.85 },
    descripcion: '6 de 10 personas (60%) perciben contención y 4 de 10 (40%) apertura.'
  },
  arg_calle3: {
    pais: 'argentina',
    total: 10,
    nombre: 'Azopardo',
    tipo: 'CALLE DE BUENOS AIRES',
    tipoGeom: 'calle',
    color: '#CD8169',
    contencion: 8,
    cruce: 0,
    apertura: 2,
    enfoque: { x: 953, y: 517, zoom: 1.85 },
    descripcion: '8 de 10 personas (80%) perciben contención y 2 de 10 (20%) apertura.'
  },
  arg_calle4: {
    pais: 'argentina',
    total: 10,
    nombre: 'Avenida Paseo Colón',
    tipo: 'AVENIDA DE BUENOS AIRES',
    tipoGeom: 'calle',
    color: '#74AAB9',
    contencion: 3,
    cruce: 0,
    apertura: 7,
    enfoque: { x: 955, y: 641, zoom: 2.05 },
    descripcion: '7 de 10 personas (70%) perciben apertura y 3 de 10 (30%) contención.'
  },
  arg_plaza_izq: {
    pais: 'argentina',
    total: 10,
    nombre: 'Plaza de las Armas Ejército Argentino',
    tipo: 'PLAZA DE BUENOS AIRES',
    tipoGeom: 'area',
    color: '#63B1C9',
    contencion: 2,
    cruce: 0,
    apertura: 8,
    enfoque: { x: 462, y: 586, zoom: 2.55 },
    descripcion: '8 de 10 personas (80%) perciben apertura y 2 de 10 (20%) contención.'
  },
  arg_plaza_der: {
    pais: 'argentina',
    total: 10,
    nombre: 'Monumento Canto al Trabajo',
    tipo: 'MONUMENTO DE BUENOS AIRES',
    tipoGeom: 'area',
    color: '#74AAB9',
    contencion: 3,
    cruce: 0,
    apertura: 7,
    enfoque: { x: 1442, y: 724, zoom: 2.65 },
    descripcion: '7 de 10 personas (70%) perciben apertura y 3 de 10 (30%) contención.'
  }
};

/* ==========================================================================
   PALABRAS PLANAS SOBRE LA CALLE Y ESPACIOS
   "ahora ya no quiero que las palabras estén en una montaña, al apretar la calle
    esas palabras van a estar planas por toda la calle, con las jerarquías que
    te dije según palabra. las palabras tienen que estar sobre la calle seleccionada
    y no se pueden salir de este color"
   ========================================================================== */
const SVG_NS = 'http://www.w3.org/2000/svg';
const mapaSvg = document.getElementById('mapa-svg');
const mapaContenido = document.getElementById('mapa-contenido');
const capaEdificios = document.getElementById('capa-edificios');
const mapaSectoresEdificios = new Map();

function crearSVG(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

// Datos oficiales de palabras clave, cantidad exacta de respuestas y jerarquía por sector
const DATOS_ENCUESTA_PALABRAS = {
  serrano: [
    { texto: 'EDIFICIOS', valor: 6, peso: 'bold' },
    { texto: 'FACHADAS', valor: 3, peso: 'regular' },
    { texto: 'ANGOSTO', valor: 3, peso: 'regular' },
    { texto: 'CERRADO', valor: 3, peso: 'regular' },
    { texto: 'PASILLO', valor: 2, peso: 'light' },
    { texto: 'CONTINUA', valor: 2, peso: 'light' },
    { texto: 'ALTOS', valor: 2, peso: 'light' }
  ],
  cochrane: [
    { texto: 'ESTRECHO', valor: 8, peso: 'bold' },
    { texto: 'EDIFICIOS', valor: 7, peso: 'bold' },
    { texto: 'CERCA', valor: 6, peso: 'bold' },
    { texto: 'PASILLO', valor: 1, peso: 'light' },
    { texto: 'CAMINAR', valor: 1, peso: 'light' },
    { texto: 'VEHÍCULOS', valor: 1, peso: 'light' }
  ],
  blanco: [
    { texto: 'EDIFICIOS', valor: 14, peso: 'bold' },
    { texto: 'CERCA', valor: 6, peso: 'bold' },
    { texto: 'ALTOS', valor: 5, peso: 'regular' },
    { texto: 'PASILLO', valor: 2, peso: 'regular' },
    { texto: 'CERRADO', valor: 2, peso: 'regular' },
    { texto: 'FACHADAS', valor: 1, peso: 'light' },
    { texto: 'OSCURA', valor: 1, peso: 'light' }
  ],
  errazuriz: [
    { texto: 'EDIFICIOS', valor: 10, peso: 'bold' },
    { texto: 'ANCHO', valor: 3, peso: 'regular' },
    { texto: 'VEHÍCULOS', valor: 3, peso: 'regular' },
    { texto: 'AMPLIO', valor: 2, peso: 'regular' },
    { texto: 'CERRADO', valor: 2, peso: 'regular' },
    { texto: 'VISTA', valor: 2, peso: 'regular' },
    { texto: 'ANGOSTO', valor: 1, peso: 'light' }
  ],
  sotomayor: [
    { texto: 'EDIFICIOS', valor: 6, peso: 'bold' },
    { texto: 'DESPEJADO', valor: 3, peso: 'regular' },
    { texto: 'CAMINAR', valor: 3, peso: 'regular' },
    { texto: 'AMPLIO', valor: 2, peso: 'regular' },
    { texto: 'EXTENSO', valor: 2, peso: 'regular' },
    { texto: 'ESPACIOSO', valor: 2, peso: 'regular' },
    { texto: 'FERIA', valor: 1, peso: 'light' }
  ],
  monumento: [
    { texto: 'EDIFICIOS', valor: 5, peso: 'bold' },
    { texto: 'RODEADO', valor: 4, peso: 'regular' },
    { texto: 'AMPLIO', valor: 3, peso: 'regular' },
    { texto: 'ABIERTO', valor: 2, peso: 'regular' },
    { texto: 'EXTENSO', valor: 1, peso: 'light' },
    { texto: 'ENCERRADO', valor: 1, peso: 'light' }
  ],
  echaurren: [
    { texto: 'EDIFICIOS', valor: 8, peso: 'bold' },
    { texto: 'AMPLIO', valor: 6, peso: 'bold' },
    { texto: 'RODEADO', valor: 5, peso: 'regular' },
    { texto: 'ABIERTO', valor: 3, peso: 'regular' },
    { texto: 'LOCALES', valor: 2, peso: 'regular' },
    { texto: 'ÁRBOLES', valor: 2, peso: 'regular' },
    { texto: 'ESPACIOSA', valor: 1, peso: 'light' },
    { texto: 'EXTENSO', valor: 1, peso: 'light' }
  ],
  muelle: [
    { texto: 'AMPLITUD', valor: 7, peso: 'bold' },
    { texto: 'MAR', valor: 7, peso: 'bold' },
    { texto: 'VISTA', valor: 7, peso: 'bold' },
    { texto: 'ABIERTO', valor: 2, peso: 'light' },
    { texto: 'LIBRE', valor: 2, peso: 'light' },
    { texto: 'CIELO', valor: 2, peso: 'light' },
    { texto: 'CONSTRUCCIONES', valor: 2, peso: 'light' }
  ],
  arg_calle1: [
    { texto: 'EDIFICIOS', valor: 8, peso: 'bold' },
    { texto: 'ANCHO', valor: 5, peso: 'regular' },
    { texto: 'AMPLIO', valor: 4, peso: 'regular' },
    { texto: 'TRÁNSITO', valor: 3, peso: 'regular' },
    { texto: 'ABIERTO', valor: 2, peso: 'light' },
    { texto: 'VISTA', valor: 2, peso: 'light' }
  ],
  arg_calle2: [
    { texto: 'EDIFICIOS', valor: 10, peso: 'bold' },
    { texto: 'CERRADO', valor: 6, peso: 'bold' },
    { texto: 'ANGOSTO', valor: 4, peso: 'regular' },
    { texto: 'FACHADAS', valor: 3, peso: 'regular' },
    { texto: 'PASILLO', valor: 2, peso: 'light' },
    { texto: 'ALTOS', valor: 2, peso: 'light' }
  ],
  arg_calle3: [
    { texto: 'CERCA', valor: 7, peso: 'bold' },
    { texto: 'EDIFICIOS', valor: 6, peso: 'bold' },
    { texto: 'ESTRECHO', valor: 4, peso: 'regular' },
    { texto: 'CAMINAR', valor: 3, peso: 'regular' },
    { texto: 'CONTINUA', valor: 2, peso: 'light' }
  ],
  arg_calle4: [
    { texto: 'EDIFICIOS', valor: 11, peso: 'bold' },
    { texto: 'ALTOS', valor: 6, peso: 'bold' },
    { texto: 'CERRADO', valor: 4, peso: 'regular' },
    { texto: 'FACHADAS', valor: 3, peso: 'regular' },
    { texto: 'RODEADO', valor: 2, peso: 'light' }
  ],
  arg_plaza_izq: [
    { texto: 'AMPLIO', valor: 7, peso: 'bold' },
    { texto: 'ABIERTO', valor: 5, peso: 'regular' },
    { texto: 'RODEADO', valor: 4, peso: 'regular' },
    { texto: 'ESPACIOSO', valor: 2, peso: 'light' },
    { texto: 'ÁRBOLES', valor: 2, peso: 'light' }
  ],
  arg_plaza_der: [
    { texto: 'AMPLITUD', valor: 8, peso: 'bold' },
    { texto: 'ABIERTO', valor: 7, peso: 'bold' },
    { texto: 'LIBRE', valor: 4, peso: 'regular' },
    { texto: 'CIELO', valor: 3, peso: 'light' },
    { texto: 'VISTA', valor: 3, peso: 'light' }
  ]
};

const defsSvg = mapaSvg.querySelector('defs') || mapaSvg.insertBefore(crearSVG('defs'), mapaSvg.firstChild);

// Clonar una sola vez las manzanas negras en <defs> en color #000000 para restarlas de las máscaras de calles,
// garantizando que ninguna letra pueda montarse sobre un edificio negro ni salir del color de la calle.
let gManzanasMascara = document.getElementById('mask-manzanas-negro');
if (!gManzanasMascara) {
  gManzanasMascara = crearSVG('g', { id: 'mask-manzanas-negro' });
  const capaManzanas = document.getElementById('capa-manzanas');
  if (capaManzanas) {
    capaManzanas.querySelectorAll('.bloque-manzana').forEach(p => {
      const c = p.cloneNode(true);
      c.removeAttribute('class');
      c.setAttribute('fill', '#000000');
      c.setAttribute('stroke', 'none');
      gManzanasMascara.appendChild(c);
    });
  }
  defsSvg.appendChild(gManzanasMascara);
}

let gManzanasMascaraArg = document.getElementById('mask-manzanas-negro-arg');
if (!gManzanasMascaraArg) {
  gManzanasMascaraArg = crearSVG('g', { id: 'mask-manzanas-negro-arg' });
  const capaManzanasArg = document.getElementById('capa-manzanas-arg');
  if (capaManzanasArg) {
    capaManzanasArg.querySelectorAll('.bloque-manzana').forEach(p => {
      const c = p.cloneNode(true);
      c.removeAttribute('class');
      c.setAttribute('fill', '#000000');
      c.setAttribute('stroke', 'none');
      gManzanasMascaraArg.appendChild(c);
    });
  }
  defsSvg.appendChild(gManzanasMascaraArg);
}

// Crear máscaras SVG estrictas para cada sector basadas en la geometría exacta de su color base.
// En calles se usa trazo blanco menos manzanas negras; en plazas/áreas se usa relleno blanco completo.
Object.keys(datosSectores).forEach(id => {
  const sec = datosSectores[id];
  const maskId = `mask-calle-${id}`;
  let maskEl = document.getElementById(maskId);
  if (!maskEl) {
    maskEl = crearSVG('mask', { id: maskId, maskUnits: 'userSpaceOnUse' });
    defsSvg.appendChild(maskEl);
  }
  while (maskEl.firstChild) maskEl.removeChild(maskEl.firstChild);

  const baseEl = document.getElementById(`base-${id}`);
  if (baseEl) {
    const clone = baseEl.cloneNode(true);
    clone.removeAttribute('id');
    if (sec.tipoGeom === 'calle') {
      clone.setAttribute('stroke', '#ffffff');
      clone.setAttribute('fill', 'none');
    } else {
      clone.setAttribute('fill', '#ffffff');
      clone.setAttribute('stroke', 'none');
    }
    maskEl.appendChild(clone);
  }

  if (sec.tipoGeom === 'calle') {
    const refMask = sec.pais === 'argentina' ? '#mask-manzanas-negro-arg' : '#mask-manzanas-negro';
    maskEl.appendChild(crearSVG('use', { href: refMask }));
  }
});

// Elemento medidor oculto para obtener el ancho exacto en píxeles de cada palabra en Montserrat
const txtMedidor = crearSVG('text', {
  x: '-9999',
  y: '-9999',
  opacity: '0',
  'pointer-events': 'none',
  'font-family': "'Montserrat', sans-serif",
  'letter-spacing': '0.07em'
});
mapaSvg.appendChild(txtMedidor);

function medirAnchoTextoSVG(texto, fontSize, peso) {
  txtMedidor.setAttribute('font-size', `${fontSize}px`);
  txtMedidor.setAttribute('font-weight', peso === 'bold' ? '900' : (peso === 'regular' ? '600' : '400'));
  txtMedidor.textContent = texto;
  const len = txtMedidor.getComputedTextLength ? txtMedidor.getComputedTextLength() : 0;
  if (len > 0) return len;
  const factor = peso === 'bold' ? 0.72 : (peso === 'regular' ? 0.66 : 0.62);
  return texto.length * fontSize * factor;
}

// Generar palabras planas juntas y con espaciado uniforme (horizontal y vertical idéntico) dentro del zoom de cada calle
function crearPalabrasCalle(gSector, sec, id) {
  const hit = document.querySelector(`.hit-interactivo[data-sector="${id}"]`);
  if (!hit || !hit.getTotalLength) return;

  const totalL = hit.getTotalLength();

  // 1. Calcular el tramo exacto visible dentro del encuadre de zoom del sector
  const { x: cx, y: cy, zoom } = sec.enfoque;
  const safeHalfW = (960 / zoom) * 0.85;
  const safeHalfH = (540 / zoom) * 0.85;
  const minX = cx - safeHalfW;
  const maxX = cx + safeHalfW;
  const minY = cy - safeHalfH;
  const maxY = cy + safeHalfH;

  let dVisStart = null;
  let dVisEnd = null;
  const muestras = 160;
  for (let s = 0; s <= muestras; s++) {
    const d = (s / muestras) * totalL;
    const pt = hit.getPointAtLength(d);
    if (pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY) {
      if (dVisStart === null) dVisStart = d;
      dVisEnd = d;
    }
  }
  if (dVisStart === null || dVisEnd === null || dVisEnd - dVisStart < 80) {
    dVisStart = totalL * 0.08;
    dVisEnd = totalL * 0.92;
  }

  // 2. Configuración por calle con espaciado uniforme fijo (hGap idéntico entre palabras y carriles juntos)
  const configCalle = {
    serrano: {
      bold: 15.5, regular: 12.5, light: 10.0,
      hGap: 8.5,
      laneOffsets: [-8.2, 8.2],
      margenExtremo: 14,
      pool: [
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'FACHADAS',  peso: 'regular' },
        { texto: 'ANGOSTO',   peso: 'regular' },
        { texto: 'CERRADO',   peso: 'regular' },
        { texto: 'PASILLO',   peso: 'light' },
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'CONTINUA',  peso: 'light' },
        { texto: 'ALTOS',     peso: 'light' }
      ]
    },
    cochrane: {
      bold: 12.5, regular: 10.5, light: 8.8,
      hGap: 7.0,
      laneOffsets: [-6.6, 6.6],
      margenExtremo: 14,
      pool: [
        { texto: 'ESTRECHO',  peso: 'bold' },
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'PASILLO',   peso: 'light' },
        { texto: 'CERCA',     peso: 'bold' },
        { texto: 'CAMINAR',   peso: 'light' },
        { texto: 'ANGOSTO',   peso: 'bold' },
        { texto: 'VEHÍCULOS', peso: 'light' }
      ]
    },
    blanco: {
      bold: 13.0, regular: 10.8, light: 9.0,
      hGap: 7.5,
      laneOffsets: [-6.9, 6.9],
      margenExtremo: 14,
      pool: [
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'ALTOS',     peso: 'regular' },
        { texto: 'PASILLO',   peso: 'regular' },
        { texto: 'CERCA',     peso: 'bold' },
        { texto: 'FACHADAS',  peso: 'light' },
        { texto: 'CERRADO',   peso: 'regular' },
        { texto: 'EDIFICIOS', peso: 'bold' }
      ]
    },
    errazuriz: {
      bold: 21.0, regular: 16.5, light: 13.2,
      hGap: 10.0,
      laneOffsets: [-16.5, 0.0, 16.5],
      margenExtremo: 18,
      pool: [
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'ANCHO',     peso: 'regular' },
        { texto: 'VEHÍCULOS', peso: 'regular' },
        { texto: 'AMPLIO',    peso: 'regular' },
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'CERRADO',   peso: 'regular' },
        { texto: 'VISTA',     peso: 'regular' },
        { texto: 'AUTOS',     peso: 'regular' },
        { texto: 'ANGOSTO',   peso: 'light' }
      ]
    },
    arg_calle1: {
      bold: 14.5, regular: 11.5, light: 9.5,
      hGap: 14.0,
      laneOffsets: [0.0],
      margenExtremo: 30,
      pool: [
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'ESPACIO',   peso: 'bold' },
        { texto: 'GRANDE',    peso: 'regular' },
        { texto: 'AMPLIA',    peso: 'regular' },
        { texto: 'ANCHA',     peso: 'regular' },
        { texto: 'ABIERTA',   peso: 'light' },
        { texto: 'RÍO',       peso: 'light' },
        { texto: 'CERRADO',   peso: 'light' }
      ]
    },
    arg_calle2: {
      bold: 14.5, regular: 11.5, light: 9.5,
      hGap: 14.0,
      laneOffsets: [0.0],
      margenExtremo: 30,
      pool: [
        { texto: 'EDIFICIOS',  peso: 'bold' },
        { texto: 'TRÁNSITO',   peso: 'bold' },
        { texto: 'ANCHA',      peso: 'regular' },
        { texto: 'MOVIMIENTO', peso: 'regular' },
        { texto: 'ESPACIO',    peso: 'regular' },
        { texto: 'ABIERTO',    peso: 'light' },
        { texto: 'CERRADA',    peso: 'light' },
        { texto: 'CARGADA',    peso: 'light' }
      ]
    },
    arg_calle3: {
      bold: 14.0, regular: 11.2, light: 9.2,
      hGap: 14.0,
      laneOffsets: [0.0],
      margenExtremo: 30,
      pool: [
        { texto: 'EDIFICIOS', peso: 'bold' },
        { texto: 'CERRADA',   peso: 'bold' },
        { texto: 'APRETADA',  peso: 'regular' },
        { texto: 'ANGOSTO',   peso: 'regular' },
        { texto: 'REDUCIDO',  peso: 'light' },
        { texto: 'DESPEJADA', peso: 'light' }
      ]
    },
    arg_calle4: {
      bold: 17.5, regular: 13.5, light: 11.0,
      hGap: 12.0,
      laneOffsets: [-12.0, 12.0],
      margenExtremo: 24,
      pool: [
        { texto: 'ANCHA',      peso: 'bold' },
        { texto: 'EDIFICIOS',  peso: 'bold' },
        { texto: 'MOVIMIENTO', peso: 'regular' },
        { texto: 'AMPLIA',     peso: 'regular' },
        { texto: 'AUTOS',      peso: 'regular' },
        { texto: 'LARGA',      peso: 'light' },
        { texto: 'DESPEJADA',  peso: 'light' }
      ]
    }
  }[id];

  if (!configCalle) return;

  const dStart = Math.min(dVisEnd - 40, dVisStart + configCalle.margenExtremo);
  const dEnd = Math.max(dStart + 40, dVisEnd - configCalle.margenExtremo);
  const usableL = dEnd - dStart;
  const hGap = configCalle.hGap;
  const numLanes = configCalle.laneOffsets.length;

  // 3. Empaquetar cada carril con ancho real medido y separación EXACTA constante (hGap)
  let animIdx = 0;
  for (let laneIdx = 0; laneIdx < numLanes; laneIdx++) {
    const offsetLat = configCalle.laneOffsets[laneIdx];
    const laneItems = [];
    let totalOcupado = 0;

    // Secuencia rotada por carril para variar el inicio de cada línea
    const offsetPool = laneIdx * 2;
    let intentos = 0;
    while (intentos < 20) {
      const wDef = configCalle.pool[(offsetPool + intentos) % configCalle.pool.length];
      const fontSize = wDef.peso === 'bold' ? configCalle.bold : (wDef.peso === 'regular' ? configCalle.regular : configCalle.light);
      const realW = medirAnchoTextoSVG(wDef.texto, fontSize, wDef.peso);
      const extra = (laneItems.length > 0 ? hGap : 0) + realW;

      if (totalOcupado + extra <= usableL) {
        laneItems.push({ ...wDef, fontSize, realW });
        totalOcupado += extra;
      } else {
        break;
      }
      intentos++;
    }

    if (laneItems.length === 0) continue;

    // Centrar el bloque compacto dentro del tramo visible de la calle
    let currentDist = dStart + (usableL - totalOcupado) / 2;

    laneItems.forEach((w) => {
      const centerDist = currentDist + w.realW / 2;
      currentDist += w.realW + hGap;

      const dClamped = Math.max(0, Math.min(totalL, centerDist));
      const p = hit.getPointAtLength(dClamped);
      const pAnt = hit.getPointAtLength(Math.max(0, dClamped - 3));
      const pSig = hit.getPointAtLength(Math.min(totalL, dClamped + 3));

      const dx = pSig.x - pAnt.x;
      const dy = pSig.y - pAnt.y;
      const angRad = Math.atan2(dy, dx);
      const nx = -Math.sin(angRad);
      const ny = Math.cos(angRad);
      const px = p.x + nx * offsetLat;
      const py = p.y + ny * offsetLat;

      let angDeg = angRad * 180 / Math.PI;
      if (angDeg > 90) angDeg -= 180;
      if (angDeg < -90) angDeg += 180;

      const gPalabra = crearSVG('g', {
        class: `palabra-calle-plana peso-${w.peso}`,
        'data-sector': id,
        'data-palabra': w.texto,
        role: 'button',
        tabindex: '0',
        transform: `translate(${px.toFixed(2)}, ${py.toFixed(2)}) rotate(${angDeg.toFixed(2)})`
      });
      gPalabra.style.transitionDelay = `${animIdx * 10 + 10}ms`;
      animIdx++;

      gPalabra.addEventListener('click', (e) => {
        if (sectorSeleccionado !== id) return;
        e.stopPropagation();
        abrirVistaPerspectiva(id, w.texto);
      });

      const txt = crearSVG('text', {
        class: 'texto-calle-plana',
        x: '0',
        y: '0',
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': "'Montserrat', sans-serif",
        'font-size': `${w.fontSize}px`,
        'font-weight': w.peso === 'bold' ? '900' : (w.peso === 'regular' ? '600' : '400'),
        'letter-spacing': '0.07em',
        fill: '#ffffff'
      });
      txt.textContent = w.texto;

      gPalabra.appendChild(txt);
      gSector.appendChild(gPalabra);
    });
  }
}

// Generar palabras planas sobre plazas, monumento y muelle con espaciado horizontal y vertical exactamente uniforme
function crearPalabrasArea(gSector, sec, id) {
  const areaDefs = {
    sotomayor: {
      cx: 929, cy: 782, ang: -30, hGap: 9, vGap: 8,
      rows: [
        [{ texto: 'DESPEJADO', peso: 'regular', size: 11.5 }, { texto: 'CAMINAR', peso: 'regular', size: 11.5 }],
        [{ texto: 'EDIFICIOS', peso: 'bold',    size: 16.0 }],
        [{ texto: 'AMPLIO',    peso: 'regular', size: 11.5 }, { texto: 'EXTENSO', peso: 'regular', size: 11.5 }],
        [{ texto: 'FERIA',     peso: 'light',   size: 10.5 }]
      ]
    },
    monumento: {
      cx: 1066, cy: 696, ang: -32.5, hGap: 4.5, vGap: 4.5,
      rows: [
        [{ texto: 'RODEADO',   peso: 'regular', size: 7.6 }],
        [{ texto: 'EDIFICIOS', peso: 'bold',    size: 10.2 }],
        [{ texto: 'AMPLIO',    peso: 'regular', size: 7.8 }],
        [{ texto: 'EXTENSO',   peso: 'light',   size: 6.8 }, { texto: 'ENCERRADO', peso: 'light',   size: 6.8 }]
      ]
    },
    echaurren: {
      cx: 637, cy: 262, ang: -21, hGap: 8, vGap: 7,
      rows: [
        [{ texto: 'RODEADO',   peso: 'regular', size: 10.0 }, { texto: 'ABIERTO',   peso: 'regular', size: 10.0 }, { texto: 'LOCALES', peso: 'regular', size: 9.8 }],
        [{ texto: 'EDIFICIOS', peso: 'bold',    size: 13.8 }, { texto: 'AMPLIO',    peso: 'bold',    size: 13.8 }],
        [{ texto: 'ÁRBOLES',   peso: 'regular', size: 9.8  }, { texto: 'ESPACIOSA', peso: 'light',   size: 8.8  }, { texto: 'EXTENSO', peso: 'light',   size: 8.8 }]
      ]
    },
    muelle: {
      // Muelle Prat tiene forma de dos brazos en ángulo: espolón norte (+60°) y explanada principal (-38.5°)
      groups: [
        {
          cx: 1268, cy: 454, ang: 60, hGap: 6, vGap: 5.5,
          rows: [
            [{ texto: 'ABIERTO',  peso: 'light', size: 8.5  }, { texto: 'LIBRE', peso: 'light', size: 8.5 }],
            [{ texto: 'AMPLITUD', peso: 'bold',  size: 11.0 }]
          ]
        },
        {
          cx: 1270, cy: 540, ang: -38.5, hGap: 8, vGap: 7,
          rows: [
            [{ texto: 'AMPLIO',         peso: 'bold',  size: 13.8 }, { texto: 'MAR',   peso: 'bold',  size: 14.5 }],
            [{ texto: 'VISTA',          peso: 'bold',  size: 13.8 }, { texto: 'CIELO', peso: 'light', size: 10.0 }],
            [{ texto: 'CONSTRUCCIONES', peso: 'light', size: 9.0  }, { texto: 'LIBRE', peso: 'light', size: 9.5  }]
          ]
        }
      ]
    },
    arg_plaza_izq: {
      cx: 462, cy: 586, ang: 4.2, hGap: 8, vGap: 7,
      rows: [
        [{ texto: 'ESPACIO',   peso: 'bold',    size: 13.5 }, { texto: 'LIBRE',  peso: 'bold',    size: 12.8 }],
        [{ texto: 'ABIERTA',   peso: 'regular', size: 11.0 }, { texto: 'GRANDE', peso: 'regular', size: 11.0 }],
        [{ texto: 'DESPEJADO', peso: 'light',   size: 9.5  }, { texto: 'AMPLIA', peso: 'light',   size: 9.5  }]
      ]
    },
    arg_plaza_der: {
      cx: 1442, cy: 724, ang: 4.2, hGap: 7, vGap: 6,
      rows: [
        [{ texto: 'ESPACIO',   peso: 'regular', size: 9.8  }, { texto: 'PLAZA',   peso: 'regular', size: 9.5  }],
        [{ texto: 'MONUMENTO', peso: 'bold',    size: 12.5 }],
        [{ texto: 'AMPLIO',    peso: 'regular', size: 9.8  }, { texto: 'ABIERTO', peso: 'light',   size: 9.0  }],
        [{ texto: 'EDIFICIOS', peso: 'light',   size: 8.8  }, { texto: 'CERRADO', peso: 'light',   size: 8.6  }]
      ]
    }
  };

  const defRoot = areaDefs[id];
  if (!defRoot) return;

  const groups = defRoot.groups ? defRoot.groups : [defRoot];
  let animIdx = 0;

  groups.forEach((def) => {
    const rad = def.ang * Math.PI / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);

    const rowHeights = def.rows.map(r => Math.max(...r.map(w => w.size)) * 0.74);
    const totalH = rowHeights.reduce((a, b) => a + b, 0) + def.vGap * Math.max(0, def.rows.length - 1);
    let curV = -totalH / 2;

    def.rows.forEach((row, ri) => {
      const rh = rowHeights[ri];
      const v = curV + rh / 2;
      curV += rh + def.vGap;

      const widths = row.map(w => medirAnchoTextoSVG(w.texto, w.size, w.peso));
      const totalW = widths.reduce((a, b) => a + b, 0) + def.hGap * Math.max(0, row.length - 1);
      let curU = -totalW / 2;

      row.forEach((w, wi) => {
        const ww = widths[wi];
        const u = curU + ww / 2;
        curU += ww + def.hGap;

        const x = def.cx + u * cosA - v * sinA;
        const y = def.cy + u * sinA + v * cosA;

        const gPalabra = crearSVG('g', {
          class: `palabra-calle-plana peso-${w.peso}`,
          'data-sector': id,
          'data-palabra': w.texto,
          role: 'button',
          tabindex: '0',
          transform: `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${def.ang.toFixed(2)})`
        });
        gPalabra.style.transitionDelay = `${animIdx * 10 + 10}ms`;
        animIdx++;

        gPalabra.addEventListener('click', (e) => {
          if (sectorSeleccionado !== id) return;
          e.stopPropagation();
          abrirVistaPerspectiva(id, w.texto);
        });

        const txt = crearSVG('text', {
          class: 'texto-calle-plana',
          x: '0',
          y: '0',
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          'font-family': "'Montserrat', sans-serif",
          'font-size': `${w.size}px`,
          'font-weight': w.peso === 'bold' ? '900' : (w.peso === 'regular' ? '600' : '400'),
          'letter-spacing': '0.07em',
          fill: '#ffffff'
        });
        txt.textContent = w.texto;

        gPalabra.appendChild(txt);
        gSector.appendChild(gPalabra);
      });
    });
  });
}

// Construir (o reconstruir con métricas exactas de Montserrat) los contenedores de palabras planas
function construirPalabrasTodosLosSectores(activoActual = null) {
  while (capaEdificios.firstChild) capaEdificios.removeChild(capaEdificios.firstChild);
  mapaSectoresEdificios.clear();

  Object.keys(datosSectores).forEach(id => {
    const sec = datosSectores[id];
    const gSector = crearSVG('g', {
      class: activoActual === id ? 'grupo-levantamiento-sector activo' : 'grupo-levantamiento-sector',
      'data-sector': id,
      mask: `url(#mask-calle-${id})`
    });

    if (sec.tipoGeom === 'calle') {
      crearPalabrasCalle(gSector, sec, id);
    } else {
      crearPalabrasArea(gSector, sec, id);
    }

    capaEdificios.appendChild(gSector);
    mapaSectoresEdificios.set(id, gSector);
  });
}

construirPalabrasTodosLosSectores(null);

// Re-medir y ajustar exactamente cuando la fuente Montserrat termine de cargar
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    construirPalabrasTodosLosSectores(sectorSeleccionado);
  });
}

/* ==========================================================================
   SISTEMA DE CÁMARA (ZOOM Y PAN FLUIDO SIN GIRO NI ROTACIÓN)
   Centrado directamente en pantalla al eliminar el panel lateral
   ========================================================================== */
const PIVOT_BASE = 960;

const VISTA_BASE = { x: 960, y: 540, zoom: 1.0, pivotX: PIVOT_BASE };
let camActual = { x: 960, y: 540, zoom: 1.0, pivotX: PIVOT_BASE };
let camDestino = { x: 960, y: 540, zoom: 1.0, pivotX: PIVOT_BASE };
let animandoCamara = false;

const ZOOM_MIN = 0.75;
const ZOOM_MAX = 5.0;

function aplicarTransformCamara() {
  const cx = camActual.x;
  const cy = camActual.y;
  const z = camActual.zoom;
  const px = camActual.pivotX !== undefined ? camActual.pivotX : PIVOT_BASE;
  mapaContenido.setAttribute(
    'transform',
    `translate(${px.toFixed(2)}, 540) scale(${z.toFixed(4)}) translate(${-cx.toFixed(2)}, ${-cy.toFixed(2)})`
  );
}

function loopCamara() {
  const f = 0.22;
  const dx = camDestino.x - camActual.x;
  const dy = camDestino.y - camActual.y;
  const dz = camDestino.zoom - camActual.zoom;
  const dp = (camDestino.pivotX !== undefined ? camDestino.pivotX : PIVOT_BASE) - (camActual.pivotX !== undefined ? camActual.pivotX : PIVOT_BASE);

  if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05 || Math.abs(dz) > 0.001 || Math.abs(dp) > 0.05) {
    camActual.x += dx * f;
    camActual.y += dy * f;
    camActual.zoom += dz * f;
    camActual.pivotX += dp * f;
    aplicarTransformCamara();
    requestAnimationFrame(loopCamara);
  } else {
    camActual.x = camDestino.x;
    camActual.y = camDestino.y;
    camActual.zoom = camDestino.zoom;
    camActual.pivotX = camDestino.pivotX;
    aplicarTransformCamara();
    animandoCamara = false;
  }
}

function animarHacia(x, y, zoom, pivotX = PIVOT_BASE) {
  camDestino.x = x;
  camDestino.y = y;
  camDestino.zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom));
  camDestino.pivotX = pivotX;
  if (!animandoCamara) {
    animandoCamara = true;
    requestAnimationFrame(loopCamara);
  }
}

aplicarTransformCamara();

/* ==========================================================================
   PANTALLA FIJA (SIN ZOOM MANUAL NI ARRASTRE LIBRE)
   El mapa permanece fijo en su vista base y solo realiza zoom automático
   al presionar/hacer clic en un sector.
   ========================================================================== */
// Prevenir zoom manual con la rueda del ratón
mapaSvg.addEventListener('wheel', (e) => {
  e.preventDefault();
}, { passive: false });

/* ==========================================================================
   INTERACCIONES HOVER Y CLICK
   ========================================================================== */
const tooltip = document.getElementById('tooltip-resumen');
const ttNombre = document.getElementById('tt-nombre');
const ttBarContencion = document.getElementById('tt-bar-contencion');
const ttBarCruce = document.getElementById('tt-bar-cruce');
const ttBarApertura = document.getElementById('tt-bar-apertura');
const ttTxtPrincipal = document.getElementById('tt-txt-principal');
const ttTxtSecundario = document.getElementById('tt-txt-secundario');

const panelInfo = document.getElementById('panel-info');
const btnCerrarInfo = document.getElementById('btn-cerrar-info');
const piTipo = document.getElementById('pi-tipo');
const piNombre = document.getElementById('pi-nombre');
const piSegContencion = document.getElementById('pi-seg-contencion');
const piSegCruce = document.getElementById('pi-seg-cruce');
const piSegApertura = document.getElementById('pi-seg-apertura');
const piValContencion = document.getElementById('pi-val-contencion');
const piValApertura = document.getElementById('pi-val-apertura');
const piVotosContencion = document.getElementById('pi-votos-contencion');
const piVotosApertura = document.getElementById('pi-votos-apertura');
const piDescripcion = document.getElementById('pi-descripcion');
const visor = document.getElementById('visor-mapa');

let sectorSeleccionado = null;
let sectorHover = null;

function mostrarTooltip(secId, e) {
  const sec = datosSectores[secId];
  if (!sec) return;

  // Nombre limpio como en el PDF (ej. SERRANO, MUELLE PRAT)
  const nombreLimpio = sec.nombre.replace(/^(?:Calle|Avenida)\s+/i, '').toUpperCase();
  ttNombre.textContent = nombreLimpio;

  const totalSec = sec.total || TOTAL_ENCUESTAS;
  const pctContVal = (sec.contencion / totalSec) * 100;
  const pctCrucVal = (sec.cruce / totalSec) * 100;
  const pctAperVal = (sec.apertura / totalSec) * 100;

  ttBarContencion.style.width = `${pctContVal}%`;
  ttBarCruce.style.width = `${pctCrucVal}%`;
  ttBarApertura.style.width = `${pctAperVal}%`;

  const fmtPct = (v) => {
    const r = Math.round(v * 10) / 10;
    return Number.isInteger(r) ? `${r}%` : `${r.toFixed(1).replace('.', ',')}%`;
  };

  if (pctAperVal === 100) {
    ttTxtPrincipal.textContent = `${fmtPct(pctAperVal)} Apertura`;
    ttTxtSecundario.textContent = `0% Contención`;
  } else if (pctContVal === 100) {
    ttTxtPrincipal.textContent = `${fmtPct(pctContVal)} Contención`;
    ttTxtSecundario.textContent = `0% Apertura`;
  } else if (pctContVal >= pctAperVal) {
    ttTxtPrincipal.textContent = `${fmtPct(pctContVal)} Contención`;
    ttTxtSecundario.textContent = pctCrucVal > 0 ? `${fmtPct(pctCrucVal)} Cruce` : `${fmtPct(pctAperVal)} Apertura`;
  } else {
    ttTxtPrincipal.textContent = `${fmtPct(pctAperVal)} Apertura`;
    ttTxtSecundario.textContent = pctCrucVal > 0 ? `${fmtPct(pctCrucVal)} Cruce` : `${fmtPct(pctContVal)} Contención`;
  }

  posicionarTooltip(e);
  tooltip.classList.add('visible');
}

function posicionarTooltip(e) {
  if (!e) return;
  const x = e.clientX;
  const y = e.clientY;
  tooltip.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%) translateY(-14px)`;
}

function ocultarTooltip() {
  tooltip.classList.remove('visible');
}

function activarHover(secId, e) {
  if (modoSelectorPais || sectorSeleccionado) return; // En selector de país o modo enfoque no elevar calles
  sectorHover = secId;

  // Levantar sutilmente la calle o espacio de color en hover
  const elElevado = document.getElementById(`hover-${secId}`);
  if (elElevado) elElevado.classList.add('activo');

  mostrarTooltip(secId, e);
}

function desactivarHover(secId) {
  if (sectorHover === secId) sectorHover = null;
  const elElevado = document.getElementById(`hover-${secId}`);
  if (elElevado) elElevado.classList.remove('activo');
  ocultarTooltip();
}

function seleccionarSector(secId) {
  if (modoSelectorPais) return;
  // Si ya está seleccionada esta misma calle, mantenerse en ella (solo salir al hacer clic fuera de las calles)
  if (sectorSeleccionado === secId) {
    return;
  }

  if (sectorSeleccionado) {
    const antElevado = document.getElementById(`hover-${sectorSeleccionado}`);
    if (antElevado) antElevado.classList.remove('activo');
    const antGEd = mapaSectoresEdificios.get(sectorSeleccionado);
    if (antGEd) antGEd.classList.remove('activo');
  }

  sectorSeleccionado = secId;
  ocultarTooltip();

  const sec = datosSectores[secId];
  if (!sec) return;

  // 1. Desactivar elevación de la calle en hover
  const elElevado = document.getElementById(`hover-${secId}`);
  if (elElevado) elElevado.classList.remove('activo');

  // 2. Activar modo enfoque suave en el resto del mapa
  visor.classList.add('modo-enfoque');

  // 3. Zoom automático hacia la calle centrada (sin giro ni rotación, sin rectángulo de información)
  animarHacia(sec.enfoque.x, sec.enfoque.y, sec.enfoque.zoom, PIVOT_BASE);

  // 4. Mostrar palabras planas sobre la calle seleccionada fluidamente
  const gEd = mapaSectoresEdificios.get(secId);
  if (gEd) {
    setTimeout(() => {
      if (sectorSeleccionado === secId) {
        gEd.classList.add('activo');
      }
    }, 120);
  }

  // 5. Se elimina la apertura del rectángulo de información a petición del usuario
}

function deseleccionarSector() {
  if (!sectorSeleccionado) return;

  const elElevado = document.getElementById(`hover-${sectorSeleccionado}`);
  if (elElevado) elElevado.classList.remove('activo');

  const gEd = mapaSectoresEdificios.get(sectorSeleccionado);
  if (gEd) gEd.classList.remove('activo');

  sectorSeleccionado = null;
  visor.classList.remove('modo-enfoque');
  if (panelInfo) panelInfo.classList.remove('abierto');
}

// Asignar eventos a las zonas interactivas (inmediatos, nativos sin retardo)
document.querySelectorAll('.hit-interactivo').forEach(hit => {
  const secId = hit.getAttribute('data-sector');

  hit.addEventListener('mouseenter', (e) => activarHover(secId, e));
  hit.addEventListener('mousemove', (e) => posicionarTooltip(e));
  hit.addEventListener('mouseleave', () => desactivarHover(secId));

  hit.addEventListener('pointerenter', (e) => activarHover(secId, e));
  hit.addEventListener('pointerleave', () => desactivarHover(secId));

  hit.addEventListener('click', (e) => {
    e.stopPropagation();
    seleccionarSector(secId);
  });

  hit.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      seleccionarSector(secId);
    }
  });
});

// Cerrar panel al hacer clic en ✕ o fuera
btnCerrarInfo.addEventListener('click', (e) => {
  e.stopPropagation();
  deseleccionarSector();
  animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);
});

mapaSvg.addEventListener('click', (e) => {
  if (e.target.closest('.palabra-calle-plana') || e.target.closest('#panel-info')) return;
  if (perspAbierta) {
    cerrarVistaPerspectiva();
    return;
  }
  if (e.target.closest('.hit-interactivo')) return;
  if (sectorSeleccionado) {
    deseleccionarSector();
    animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (perspAbierta) {
      cerrarVistaPerspectiva();
      return;
    }
    deseleccionarSector();
    animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);
  }
});

/* ==========================================================================
   SECUENCIA DE INTRODUCCIÓN Y CONTROL DE PÁGINAS (Páginas 1, 2 y 3)
   - Página 1: Título ("Pasos por la Amplitud")
   - Página 2: Pregunta y Subtítulo juntos (con animación coordinada)
   - Página 3: Mapa interactivo (pantalla principal)
   - Menú fijo kebab interactivo (una bolita por página) con tiempos extendidos
   ========================================================================== */
const pantallaIntro = document.getElementById('pantalla-intro');
const vistaP2 = document.getElementById('vista-p2');
const vistaP3P4 = document.getElementById('vista-p3-p4');
const introPregunta = document.getElementById('intro-pregunta');
const introSubtitulo = document.getElementById('intro-subtitulo');
const svgHuellas = document.getElementById('svg-huellas');
const menuKebab = document.getElementById('menu-kebab');
const puntosKebab = menuKebab ? menuKebab.querySelectorAll('.kebab-punto') : [];

let introActiva = true;
let paginaActual = 1;
let timerAutoAvance = null;
let timerPasosP1 = null;
let timerPasosP2 = null;
let timerSubtituloP2 = null;

// Crear huellas a lo largo de una trayectoria diagonal de esquina a esquina
function crearRutaHuellas(numPasos, inicioX, inicioY, finX, finY) {
  const elems = [];
  const dx = (finX - inicioX) / numPasos;
  const dy = (finY - inicioY) / numPasos;
  const angTrayectoria = Math.atan2(dy, dx) * 180 / Math.PI;
  const angRad = angTrayectoria * Math.PI / 180;
  const nx = -Math.sin(angRad); // Vector normal perpendicular a la trayectoria
  const ny = Math.cos(angRad);

  for (let i = 0; i < numPasos; i++) {
    const esPieIzquierdo = (i % 2 === 0);
    const colorPaso = esPieIzquierdo ? '#3FC2E9' : '#F17149'; // Celeste (Apertura) y Naranja (Contención)
    const colorOnda = esPieIzquierdo ? 'rgba(63, 194, 233, 0.5)' : 'rgba(241, 113, 73, 0.5)';
    const despNormal = esPieIzquierdo ? -22 : 22;
    const angPie = angTrayectoria + 90 + (esPieIzquierdo ? -6 : 6);

    const x = inicioX + (i + 0.5) * dx + nx * despNormal;
    const y = inicioY + (i + 0.5) * dy + ny * despNormal;

    const gH = crearSVG('g', {
      class: 'huella-zapato',
      transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angPie.toFixed(1)})`
    });

    const gPisada = crearSVG('g', {
      class: 'huella-pisada',
      transform: esPieIzquierdo ? 'scale(-0.84, 0.84)' : 'scale(0.84, 0.84)'
    });

    // Onda de impacto que se expande al pisar
    const onda = crearSVG('ellipse', {
      cx: 0,
      cy: -10,
      rx: 16,
      ry: 26,
      class: 'onda-pisada',
      fill: 'none',
      stroke: colorOnda,
      'stroke-width': 1.5
    });

    // Suela anatómica con arco interior y puntera (exacta del PDF Página 2)
    const suela = crearSVG('path', {
      d: 'M -3 -4 C -4 -13 -13 -22 -8 -34 C -4 -39 4 -39 8 -34 C 13 -24 11 -12 7 -4 C 6 0 -2 0 -3 -4 Z',
      fill: colorPaso
    });

    // Tacón trasero ovalado proporcional
    const tacon = crearSVG('path', {
      d: 'M -7 7 C -8 3 -6 2 0 2 C 6 2 8 3 7 7 C 6 15 -6 15 -7 7 Z',
      fill: colorPaso
    });

    gPisada.appendChild(onda);
    gPisada.appendChild(suela);
    gPisada.appendChild(tacon);
    gH.appendChild(gPisada);
    svgHuellas.appendChild(gH);
    elems.push(gH);
  }
  return elems;
}

// 1. Huellas de la Página 1 (recorrido diagonal de esquina a esquina)
const huellasP1 = crearRutaHuellas(16, 70, 50, 1850, 1030);

// 2. Huellas de la Página 2 (recorrido diagonal hacia la salida al mapa)
const huellasP2 = crearRutaHuellas(16, 70, 50, 1870, 1050);

function actualizarKebab(numPagina) {
  paginaActual = numPagina;
  puntosKebab.forEach(p => {
    const pag = parseInt(p.dataset.pagina, 10);
    if (pag === numPagina) {
      p.classList.add('activo');
      p.setAttribute('aria-current', 'page');
    } else {
      p.classList.remove('activo');
      p.removeAttribute('aria-current');
    }
  });
}

function limpiarTimersIntro() {
  if (timerAutoAvance) { clearTimeout(timerAutoAvance); timerAutoAvance = null; }
  if (timerPasosP1) { clearTimeout(timerPasosP1); timerPasosP1 = null; }
  if (timerPasosP2) { clearTimeout(timerPasosP2); timerPasosP2 = null; }
  if (timerSubtituloP2) { clearTimeout(timerSubtituloP2); timerSubtituloP2 = null; }
}

let pasoP1 = 0;
function animarPasosP1() {
  if (!introActiva || paginaActual !== 1) return;
  if (pasoP1 < huellasP1.length) {
    const h = huellasP1[pasoP1];
    h.classList.add('visible', 'pisando');

    setTimeout(() => {
      if (h) h.classList.add('desvanecida');
    }, 600);

    pasoP1++;
    timerPasosP1 = setTimeout(animarPasosP1, 165);
  } else {
    // Los pasos llegaron a la esquina inferior derecha.
    // Pausa breve tras terminar los pasos antes de pasar a la página 2:
    timerAutoAvance = setTimeout(() => {
      if (paginaActual === 1) {
        irAPagina(2);
      }
    }, 550);
  }
}

let pasoP2 = 0;
function animarPasosP2() {
  if (!introActiva || paginaActual !== 2) return;
  if (pasoP2 < huellasP2.length) {
    const h = huellasP2[pasoP2];
    h.classList.add('visible', 'pisando');

    setTimeout(() => {
      if (h) h.classList.add('desvanecida');
    }, 650);

    pasoP2++;
    timerPasosP2 = setTimeout(animarPasosP2, 200);
  } else {
    // Los pasos llegaron al final del recorrido.
    // Pausa prolongada para leer con toda calma la pregunta y el texto juntos:
    timerAutoAvance = setTimeout(() => {
      if (paginaActual === 2) {
        irAPagina(3);
      }
    }, 3600);
  }
}

/* ==========================================================================
   SISTEMA DUAL DE PAÍSES (CHILE / ARGENTINA): ARMADO POR PIEZAS Y ELECCIÓN
   ========================================================================== */
const mapaChileEl = document.getElementById('mapa-chile');
const mapaArgentinaEl = document.getElementById('mapa-argentina');
const encabezadoCiudadEl = document.getElementById('encabezado-ciudad');
const ctaPaisEl = document.getElementById('cta-pais');
const ctaPaisNombreEl = document.getElementById('cta-pais-nombre');
const btnElegirArgentina = document.getElementById('btn-elegir-argentina');
const btnElegirChile = document.getElementById('btn-elegir-chile');

let paisActual = 'chile';
let paisFijado = null;
let modoSelectorPais = false;
let timerCicloPais = null;
let timerCambioPiezas = null;
let timerFijarPais = null;

function limpiarTimersPais() {
  if (timerCicloPais) { clearTimeout(timerCicloPais); timerCicloPais = null; }
  if (timerCambioPiezas) { clearTimeout(timerCambioPiezas); timerCambioPiezas = null; }
  if (timerFijarPais) { clearTimeout(timerFijarPais); timerFijarPais = null; }
}

// Asignar desplazamientos orgánicos y retardos escalonados a cada pieza del mapa
function prepararPiezasMapa(mapaEl) {
  if (!mapaEl) return;
  const piezas = mapaEl.querySelectorAll('.bloque-manzana, .patio-manzana, [id^="capa-colores-base"] > path');
  const total = piezas.length || 1;
  piezas.forEach((el, idx) => {
    el.classList.add('pieza-mapa');
    const ang = ((idx * 137.5) % 360) * Math.PI / 180;
    const dist = 34 + (idx % 5) * 18;
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist;
    const delay = Math.round((idx / total) * 460);
    el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    el.style.setProperty('--delay', `${delay}ms`);
  });
}

prepararPiezasMapa(mapaChileEl);
prepararPiezasMapa(mapaArgentinaEl);

function actualizarUIPais(pais) {
  const esArg = pais === 'argentina';
  if (encabezadoCiudadEl) {
    encabezadoCiudadEl.textContent = esArg ? 'Buenos Aires' : 'Valparaíso';
  }
  if (ctaPaisNombreEl) {
    ctaPaisNombreEl.textContent = esArg ? 'ARGENTINA' : 'CHILE';
  }
  if (ctaPaisEl) {
    ctaPaisEl.setAttribute('aria-label', esArg ? 'Explorar aquí: Argentina' : 'Explorar aquí: Chile');
  }
}

function mostrarMapaPaisConPiezas(pais) {
  paisActual = pais;
  actualizarUIPais(pais);

  const mapaEntrante = pais === 'argentina' ? mapaArgentinaEl : mapaChileEl;
  const mapaSaliente = pais === 'argentina' ? mapaChileEl : mapaArgentinaEl;

  if (mapaSaliente) {
    mapaSaliente.classList.remove('activo');
    mapaSaliente.classList.add('piezas-dispersas');
  }
  if (mapaEntrante) {
    mapaEntrante.classList.add('piezas-dispersas');
    mapaEntrante.classList.add('activo');
    // Forzar estado inicial disperso y luego armar pieza por pieza
    void mapaEntrante.getBoundingClientRect();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (paisActual === pais) {
          mapaEntrante.classList.remove('piezas-dispersas');
        }
      });
    });
  }
}

function programarSiguientePais(esperaMs = 2900) {
  limpiarTimersPais();
  if (!modoSelectorPais) return;
  // Esperar unos segundos con el mapa armado y luego desarmar y armar el otro país
  timerCicloPais = setTimeout(() => {
    if (!modoSelectorPais) return;
    const mapaVisible = paisActual === 'argentina' ? mapaArgentinaEl : mapaChileEl;
    if (mapaVisible) {
      mapaVisible.classList.remove('armado-inicial');
      mapaVisible.classList.add('piezas-dispersas');
    }

    const siguiente = paisActual === 'chile' ? 'argentina' : 'chile';
    timerCambioPiezas = setTimeout(() => {
      if (!modoSelectorPais) return;
      mostrarMapaPaisConPiezas(siguiente);
      programarSiguientePais(2900);
    }, 450);
  }, esperaMs);
}

function iniciarModoSelectorPais() {
  const veniaDePaisFijado = Boolean(paisFijado);
  const mapaSaliente = paisActual === 'argentina' ? mapaArgentinaEl : mapaChileEl;

  limpiarTimersPais();
  if (perspAbierta) cerrarVistaPerspectiva();
  deseleccionarSector();
  // Mantener el mapa a su tamaño completo en la pantalla de elección
  animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);

  modoSelectorPais = true;
  paisFijado = null;
  visor.classList.add('modo-selector-pais');
  visor.classList.remove('pais-fijo');

  // Ocultar el 4° punto y dejar activo el 3° punto (elección de país)
  const kebabPunto4 = document.getElementById('kebab-punto-4');
  if (kebabPunto4) {
    kebabPunto4.classList.add('kebab-oculto');
    kebabPunto4.setAttribute('aria-hidden', 'true');
  }
  actualizarKebab(3);

  // Si salimos de un país fijado, primero desarmar sus piezas y luego armar Chile
  if (veniaDePaisFijado && mapaSaliente) {
    void mapaSaliente.getBoundingClientRect();
    mapaSaliente.classList.add('piezas-dispersas');
    timerCambioPiezas = setTimeout(() => {
      if (!modoSelectorPais) return;
      mostrarMapaPaisConPiezas('chile');
      programarSiguientePais();
    }, 450);
  } else {
    // Al llegar desde la pantalla 2: esperar a que la pregunta termine de desvanecerse por completo
    // para que nada choque, y luego armar Chile de forma más pausada y fluida
    visor.classList.add('intro-saliendo');
    if (mapaChileEl) {
      mapaChileEl.classList.remove('activo', 'armado-inicial');
      mapaChileEl.classList.add('piezas-dispersas');
    }
    if (mapaArgentinaEl) {
      mapaArgentinaEl.classList.remove('activo', 'armado-inicial');
      mapaArgentinaEl.classList.add('piezas-dispersas');
    }
    timerCambioPiezas = setTimeout(() => {
      if (!modoSelectorPais) return;
      visor.classList.remove('intro-saliendo');
      if (mapaChileEl) mapaChileEl.classList.add('armado-inicial');
      mostrarMapaPaisConPiezas('chile');
      programarSiguientePais(3600);
    }, 480);
  }
}

function fijarPais(pais) {
  const mapaSaliente = paisActual === 'argentina' ? mapaArgentinaEl : mapaChileEl;

  limpiarTimersPais();
  modoSelectorPais = false;
  paisFijado = pais;
  actualizarUIPais(pais);

  visor.classList.remove('modo-selector-pais', 'pais-fijo', 'intro-saliendo');
  animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);

  // Mostrar 4° punto (exploración fija del país) para poder volver a elección con el punto 3
  const kebabPunto4 = document.getElementById('kebab-punto-4');
  if (kebabPunto4) {
    kebabPunto4.classList.remove('kebab-oculto');
    kebabPunto4.setAttribute('aria-hidden', 'false');
  }
  actualizarKebab(4);

  // Desarmar las piezas actuales y luego armar pieza por pieza el mapa del país elegido
  if (mapaSaliente) {
    void mapaSaliente.getBoundingClientRect();
    mapaSaliente.classList.add('piezas-dispersas');
  }

  timerCambioPiezas = setTimeout(() => {
    if (paisFijado !== pais) return;
    mostrarMapaPaisConPiezas(pais);

    // Una vez armado, fijar el estado estático para una interacción 100% fluida
    timerFijarPais = setTimeout(() => {
      if (paisFijado === pais) {
        visor.classList.add('pais-fijo');
      }
    }, 950);
  }, 420);
}

if (btnElegirArgentina) {
  btnElegirArgentina.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!modoSelectorPais) return;
    fijarPais('argentina');
  });
}

if (btnElegirChile) {
  btnElegirChile.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!modoSelectorPais) return;
    fijarPais('chile');
  });
}

// También permitir seleccionar el país presionando directamente su mapa cuando está armado
if (mapaChileEl) {
  mapaChileEl.addEventListener('click', (e) => {
    if (!modoSelectorPais || mapaChileEl.classList.contains('piezas-dispersas')) return;
    e.stopPropagation();
    fijarPais('chile');
  });
}

if (mapaArgentinaEl) {
  mapaArgentinaEl.addEventListener('click', (e) => {
    if (!modoSelectorPais || mapaArgentinaEl.classList.contains('piezas-dispersas')) return;
    e.stopPropagation();
    fijarPais('argentina');
  });
}

function irAPagina(numPagina, esManual = false) {
  limpiarTimersIntro();
  limpiarTimersPais();
  actualizarKebab(numPagina);

  if (numPagina === 1) {
    if (perspAbierta) cerrarVistaPerspectiva();
    deseleccionarSector();
    modoSelectorPais = false;
    paisFijado = null;
    visor.classList.remove('modo-selector-pais', 'pais-fijo', 'intro-saliendo');
    if (ctaPaisEl) ctaPaisEl.classList.remove('fijado');
    const kebabPunto4 = document.getElementById('kebab-punto-4');
    if (kebabPunto4) {
      kebabPunto4.classList.add('kebab-oculto');
      kebabPunto4.setAttribute('aria-hidden', 'true');
    }

    introActiva = true;
    pantallaIntro.classList.remove('oculta');
    pantallaIntro.style.display = 'flex';
    pantallaIntro.style.pointerEvents = 'auto';
    requestAnimationFrame(() => {
      pantallaIntro.style.opacity = '1';
    });

    vistaP3P4.classList.remove('activa', 'con-subtitulo', 'saliendo');
    vistaP2.classList.add('activa');

    // Resetear huellas de ambas páginas
    huellasP1.forEach(h => h.classList.remove('visible', 'pisando', 'desvanecida'));
    huellasP2.forEach(h => h.classList.add('desvanecida'));

    pasoP1 = 0;
    timerPasosP1 = setTimeout(animarPasosP1, 350);

  } else if (numPagina === 2) {
    if (perspAbierta) cerrarVistaPerspectiva();
    deseleccionarSector();
    modoSelectorPais = false;
    paisFijado = null;
    visor.classList.remove('modo-selector-pais', 'pais-fijo', 'intro-saliendo');
    if (ctaPaisEl) ctaPaisEl.classList.remove('fijado');
    const kebabPunto4 = document.getElementById('kebab-punto-4');
    if (kebabPunto4) {
      kebabPunto4.classList.add('kebab-oculto');
      kebabPunto4.setAttribute('aria-hidden', 'true');
    }

    introActiva = true;
    pantallaIntro.classList.remove('oculta');
    pantallaIntro.style.display = 'flex';
    pantallaIntro.style.pointerEvents = 'auto';
    requestAnimationFrame(() => {
      pantallaIntro.style.opacity = '1';
    });

    huellasP1.forEach(h => h.classList.add('desvanecida'));

    vistaP2.classList.remove('activa');
    vistaP3P4.classList.remove('con-subtitulo', 'saliendo');
    vistaP3P4.classList.add('activa');

    // Primero se muestra solo la pregunta en el centro un rato, luego sube y aparece el texto de abajo
    timerSubtituloP2 = setTimeout(() => {
      if (introActiva && paginaActual === 2) {
        vistaP3P4.classList.add('con-subtitulo');
      }
    }, 1500);

    huellasP2.forEach(h => h.classList.remove('visible', 'pisando', 'desvanecida'));

    pasoP2 = 0;
    timerPasosP2 = setTimeout(animarPasosP2, 350);

  } else if (numPagina === 3) {
    cerrarIntro();
    iniciarModoSelectorPais();
  }
}

function cerrarIntro() {
  introActiva = false;
  limpiarTimersIntro();
  pantallaIntro.style.pointerEvents = 'none';

  // Paso 1: la pregunta, el subtítulo y las huellas se retiran limpiamente hacia arriba sobre blanco puro
  vistaP2.classList.remove('activa');
  vistaP3P4.classList.add('saliendo');
  huellasP1.forEach(h => h.classList.add('desvanecida'));
  huellasP2.forEach(h => h.classList.add('desvanecida'));

  // Paso 2: cuando la pantalla ya está 100% blanca y vacía, retirar el overlay sin choque visual
  timerAutoAvance = setTimeout(() => {
    if (introActiva) return;
    pantallaIntro.style.opacity = '0';
    pantallaIntro.classList.add('oculta');
    vistaP3P4.classList.remove('activa', 'con-subtitulo', 'saliendo');
  }, 420);
}

// Iniciar secuencia en Página 1 tras 300ms
setTimeout(() => irAPagina(1), 300);

// Navegación interactiva mediante los botones del menú kebab
puntosKebab.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const pag = parseInt(btn.dataset.pagina, 10);
    if (pag === 4) return;
    irAPagina(pag, true);
  });
});

// Clic en el fondo de la pantalla de introducción: avanza a la siguiente página
pantallaIntro.addEventListener('click', (e) => {
  if (e.target.closest('#menu-kebab')) return;
  if (paginaActual === 1) {
    irAPagina(2, true);
  } else if (paginaActual === 2) {
    irAPagina(3, true);
  }
});

/* ==========================================================================
   VISTA INMERSIVA EN PERSPECTIVA (1 PUNTO DE FUGA + SCROLL POR LA CALLE)
   - Al presionar cualquier palabra clave sobre una calle o espacio se entra
     a la perspectiva de ese lugar.
   - Edificios 2D levantados a ambos lados, semitransparentes del color de la calle.
   - Respuestas completas relacionadas a la palabra clave seleccionada en
     perspectiva sobre la calle (estilo tipográfico Montserrat, scrolleable).
   ========================================================================== */
const vistaPerspectiva = document.getElementById('vista-perspectiva');
const btnVolverMapa = document.getElementById('btn-volver-mapa');
const perspSectorNombre = document.getElementById('persp-sector-nombre');
const perspPalabraBadge = document.getElementById('persp-palabra-badge');
const perspPillsPalabras = document.getElementById('persp-pills-palabras');
const perspEdificiosIzq = document.getElementById('persp-edificios-izq');
const perspEdificiosDer = document.getElementById('persp-edificios-der');
const perspStopTop = document.getElementById('persp-stop-top');
const perspStopMid = document.getElementById('persp-stop-mid');
const perspStopBot = document.getElementById('persp-stop-bot');
const listaFrasesCalle = document.getElementById('lista-frases-calle');
const perspIndicadorScroll = document.getElementById('persp-indicador-scroll');
const perspProgresoBarra = document.getElementById('persp-progreso-barra');

let perspAbierta = false;
let perspSectorActual = null;
let perspPalabraActual = null;
let perspScrollActual = 0;
let perspScrollDestino = 0;
let perspScrollMax = 600;
let perspAnimando = false;
let perspTouchY = null;

// Base de respuestas completas reales por sector y palabra clave (Chile — Barrio Puerto, Valparaíso)
const RESPUESTAS_ENCUESTA_COMPLETAS = {
  serrano: {
    EDIFICIOS: [
      'Edificios delimitan como en los otros',
      'recorrido definido por los edificios',
      'Rodeada de edificios.'
    ],
    FACHADAS: [
      'Las fachadas hace que la mirada avance hacia adelante y no hacia los lados',
      'Las fachadas forman una continuidad que hace que se sienta como un corredor',
      'Calle angosta y fachadas altas'
    ],
    ANGOSTO: [
      'Calle angosta y fachadas altas'
    ],
    CERRADO: [
      'son calles cerradas',
      'No se siente tan cerrado como otras calles.',
      'Calle como encerrada.'
    ],
    PASILLO: [
      'La calle luce como un pasillo largo',
      'Las fachadas forman una continuidad que hace que se sienta como un corredor'
    ],
    CONTINUA: [
      'Las fachadas forman una continuidad que hace que se sienta como un corredor',
      'La calle es continua y muy apretada.'
    ],
    ALTOS: [
      'Calle angosta y fachadas altas'
    ]
  },
  cochrane: {
    ESTRECHO: [
      'La calle parece estrecha porque los edificios están cerca y no se ve más allá de las fachadas',
      'Los edificios también están muy cerca uno frente a otro y la calle se siente estrecha',
      'La cuadra de los edificios y el espacio destinado a los vehiculos hacen que la calle se sienta estrecha',
      'Espacio estrecho, poco espacio para caminar',
      'Calle estrecha.'
    ],
    EDIFICIOS: [
      'La calle parece estrecha porque los edificios están cerca y no se ve más allá de las fachadas',
      'Los edificios también están muy cerca uno frente a otro y la calle se siente estrecha',
      'La cuadra de los edificios y el espacio destinado a los vehiculos hacen que la calle se sienta estrecha',
      'La calle se ve más angosta por que los edificios están muy próximos entre sí',
      'Al igual que Blanco, existe menos espacio que en los otros lugares, un edificio muy cerca del otro',
      'Edificios muy cerca unos de otros.',
      'Edificios muy cercanos.'
    ],
    CERCA: [
      'La calle parece estrecha porque los edificios están cerca y no se ve más allá de las fachadas',
      'Los edificios también están muy cerca uno frente a otro y la calle se siente estrecha',
      'La calle se ve más angosta por que los edificios están muy próximos entre sí',
      'Al igual que Blanco, existe menos espacio que en los otros lugares, un edificio muy cerca del otro',
      'Edificios muy cerca unos de otros.',
      'Edificios muy cercanos.'
    ],
    PASILLO: [
      'Se forma como un pasillo.'
    ],
    CAMINAR: [
      'Espacio estrecho, poco espacio para caminar'
    ],
    VEHÍCULOS: [
      'La cuadra de los edificios y el espacio destinado a los vehiculos hacen que la calle se sienta estrecha'
    ]
  },
  blanco: {
    EDIFICIOS: [
      'Los edificios son muy altos y están muy cerca uno del otro transformando el espacio en más encerrado',
      'Los edificios forman un pasillo junto a la calle',
      'Los edificios hacen que el espacio se sienta acotado',
      'Los edificios son altos y están cerca de la calle, por eso siento que la vista queda limitada',
      'La continuidad del espacio y los edificios reducen la apertura',
      'Edificios muy cercanos entre sí.',
      'Edificios muy cercanos.',
      'Vereda estrecha por cercanía de edificios.',
      'Calle cerrada y edificios altos.',
      'Edificios forman un pasillo.'
    ],
    CERCA: [
      'Los edificios son muy altos y están muy cerca uno del otro transformando el espacio en más encerrado',
      'Los edificios son altos y están cerca de la calle, por eso siento que la vista queda limitada',
      'Edificios muy cercanos entre sí.',
      'Edificios muy cercanos.',
      'Vereda estrecha por cercanía de edificios.'
    ],
    ALTOS: [
      'Los edificios son muy altos y están muy cerca uno del otro transformando el espacio en más encerrado',
      'Las fachadas sin altas y uno fuerte a la otra, por tan altas que reducen la mirada al fuerte',
      'Los edificios son altos y están cerca de la calle, por eso siento que la vista queda limitada',
      'Calle cerrada y edificios altos.'
    ],
    PASILLO: [
      'Los edificios forman un pasillo junto a la calle',
      'Edificios forman un pasillo.'
    ],
    CERRADO: [
      'Los edificios son muy altos y están muy cerca uno del otro transformando el espacio en más encerrado',
      'Calle cerrada y edificios altos.'
    ],
    FACHADAS: [
      'Las fachadas sin altas y uno fuerte a la otra, por tan altas que reducen la mirada al fuerte'
    ]
  },
  errazuriz: {
    EDIFICIOS: [
      'La calle es ancha, los edificios y el tránsito de vehículos hacen que se sienta más limitado el espacio',
      'Entre edificios se observa paredes y calles. Menos luz.',
      'Edificios muy encima, se ve cerrado.',
      'Edificios alrededor, pero distintos puntos de vista.',
      'Los edificios muy cercanos a la avenida.',
      'Edificios bloquean la vista.',
      'Muchos edificios y autos.',
      'Edificios juntos, se ve cerrado'
    ],
    ANCHO: [
      'La calle es ancha, los edificios y el tránsito de vehículos hacen que se sienta más limitado el espacio',
      'La calzada es ancha y se puede mirar a lo largo de la avenida, aunque el movimiento de autos delimita un poco',
      'el ancho de la avenida permite percibir un espacio extenso'
    ],
    VEHÍCULOS: [
      'La calle es ancha, los edificios y el tránsito de vehículos hacen que se sienta más limitado el espacio'
    ],
    AUTOS: [
      'La calzada es ancha y se puede mirar a lo largo de la avenida, aunque el movimiento de autos delimita un poco',
      'Muchos edificios y autos.'
    ],
    AMPLIO: [
      'Se puede ver a lo largo de la avenida, es una calle bastante amplia'
    ],
    CERRADO: [
      'Edificios muy encima, se ve cerrado.',
      'Edificios juntos, se ve cerrado'
    ],
    VISTA: [
      'Edificios alrededor, pero distintos puntos de vista.',
      'Edificios bloquean la vista.'
    ],
    ANGOSTO: [
      'El espacio es más angosto, para transitar hay que tener más cuidado para no chocar con alguien'
    ]
  },
  sotomayor: {
    EDIFICIOS: [
      'Hay espacio despejado en el centro y puedo ver a cierta distancia los edificios, no están sobre mí',
      'El centro está bastante despejado y los edificios están a buena distancia así que no siento que me encierren',
      'Edificios muy altos que hacen sentir apretado.',
      'Los edificios hacen que uno no tenga muchos límites.',
      'Edificios bajos y separados.'
    ],
    DESPEJADO: [
      'Hay espacio despejado en el centro y puedo ver a cierta distancia los edificios, no están sobre mí',
      'El centro está bastante despejado y los edificios están a buena distancia así que no siento que me encierren',
      'Luminoso y despejado, se puede observar el entorno'
    ],
    CAMINAR: [
      'Hay poco espacio para caminar por la feria, eso hace que se achique la vereda'
    ],
    AMPLIO: [
      'El lugar es amplio y extenso'
    ],
    EXTENSO: [
      'El lugar es amplio y extenso'
    ],
    FERIA: [
      'Hay poco espacio para caminar por la feria, eso hace que se achique la vereda'
    ]
  },
  monumento: {
    EDIFICIOS: [
      'Espacio amplio, se (?) hay edificios se puede ver por el mar',
      'Rodeado de edificios, se siente encerrado.',
      'Edificios a los lados.',
      'Muchos edificios alrededor.'
    ],
    RODEADO: [
      'El monumento está rodeado de espacio libre como plaza sotomayor',
      'Rodeado de edificios, se siente encerrado.'
    ],
    AMPLIO: [
      'Al igual que plaza sotomayor el espacio es amplio aunque no tiene por donde caminar',
      'El monumento se puede observar desde muchos puntos, es un espacio amplio',
      'Espacio amplio, se (?) hay edificios se puede ver por el mar'
    ],
    EXTENSO: [
      'El monumento se encuentra en un espacio extenso'
    ],
    ENCERRADO: [
      'Rodeado de edificios, se siente encerrado.'
    ]
  },
  echaurren: {
    EDIFICIOS: [
      'Los edificios y la distribución de los edificios contienen',
      'Es un lugar amplio, está rodeado de edificios pero dejando mucho espacio dentro de la plaza para desplazarse',
      'Los locales / edificios hacen que se perciba en contención, está todo rodeado',
      'Aunque está el aire libre, los edificios que la rodean hacen que se sienta contenido',
      'Es un espacio abierto y extenso, pero está completamente rodeado de edificios, por lo que queda en un punto medio',
      'Edificios apretados, pero no tanto.',
      'Amplio, aunque los edificios no están tan cerca.'
    ],
    AMPLIO: [
      'Es un lugar amplio, está rodeado de edificios pero dejando mucho espacio dentro de la plaza para desplazarse',
      'Amplio, aunque los edificios no están tan cerca.',
      'Plaza amplia y espacio abierto.'
    ],
    RODEADO: [
      'Es un lugar amplio, está rodeado de edificios pero dejando mucho espacio dentro de la plaza para desplazarse',
      'Los locales / edificios hacen que se perciba en contención, está todo rodeado',
      'Aunque está el aire libre, los edificios que la rodean hacen que se sienta contenido',
      'Es un espacio abierto y extenso, pero está completamente rodeado de edificios, por lo que queda en un punto medio'
    ],
    ABIERTO: [
      'Es un espacio abierto y extenso, pero está completamente rodeado de edificios, por lo que queda en un punto medio',
      'Plaza amplia y espacio abierto.'
    ],
    LOCALES: [
      'los locales delimitan la plaza',
      'Los locales / edificios hacen que se perciba en contención, está todo rodeado'
    ],
    ÁRBOLES: [
      'Árboles y plaza espaciosa.'
    ],
    ESPACIOSA: [
      'Árboles y plaza espaciosa.'
    ],
    EXTENSO: [
      'Es un espacio abierto y extenso, pero está completamente rodeado de edificios, por lo que queda en un punto medio'
    ]
  },
  muelle: {
    AMPLITUD: [
      'La amplitud del espacio es muy amplio, se abre el mar y es muy espaciado'
    ],
    AMPLIO: [
      'Hay más espacios para caminar y no hay construcciones que delimiten el espacio para caminar, es amplio',
      'Siento que el espacio es amplio porque puedo mirar el mar sin que los edificios tapen la vista',
      'La amplitud del espacio es muy amplio, se abre el mar y es muy espaciado',
      'Abierto, vista amplia al mar y pocas construcciones.'
    ],
    MAR: [
      'Siento que el espacio es amplio porque puedo mirar el mar sin que los edificios tapen la vista',
      'Me da esa sensación (?) la vista hacia el puerto y el espacio entre el paseo y el mar',
      'La vista da al mar y se ve bien el cielo, mucho espacio',
      'La amplitud del espacio es muy amplio, se abre el mar y es muy espaciado',
      'Espacio libre y vista al mar.',
      'Abierto, vista amplia al mar y pocas construcciones.',
      'Se ve el mar, edificios a distancia y espacio para mirar.'
    ],
    VISTA: [
      'Siento que el espacio es amplio porque puedo mirar el mar sin que los edificios tapen la vista',
      'Me da esa sensación (?) la vista hacia el puerto y el espacio entre el paseo y el mar',
      'La vista da al mar y se ve bien el cielo, mucho espacio',
      'Espacio libre y vista al mar.',
      'Abierto, vista amplia al mar y pocas construcciones.',
      'Me gusta que pueda llegar la vista.'
    ],
    ABIERTO: [
      'Está abierto, se puede visualizar el horizonte y el cielo',
      'Abierto, vista amplia al mar y pocas construcciones.'
    ],
    LIBRE: [
      'Espacio libre y vista al mar.',
      'Espacio libre, grande y espacioso.'
    ],
    CIELO: [
      'La vista da al mar y se ve bien el cielo, mucho espacio',
      'Está abierto, se puede visualizar el horizonte y el cielo'
    ],
    CONSTRUCCIONES: [
      'Hay más espacios para caminar y no hay construcciones que delimiten el espacio para caminar, es amplio',
      'Abierto, vista amplia al mar y pocas construcciones.'
    ]
  },
  // Respuestas reales de ARGENTINA (Barrio Puerto, Buenos Aires — 10 encuestas)
  arg_calle1: {
    EDIFICIOS: [
      'Los edificios son enormes, se siente cerrado.',
      'Hay muchos edificios y cosas a los lados.',
      'Hay edificios bastante grandes a los costados.',
      'Son avenidas amplias y hay bastante distancia entre edificios.'
    ],
    ESPACIO: [
      'Tiene mucho más espacio.',
      'Amplio y espacioso.',
      'Es una avenida grande, con buena visibilidad y espacio.',
      'Me parece bastante abierta, sobre todo por el espacio que tiene hacia el puerto.'
    ],
    GRANDE: [
      'Es grande y tiene el río cerca a la vista.',
      'Hay edificios bastante grandes a los costados.',
      'Es una avenida bastante ancha con veredas grandes.',
      'Es una avenida grande, con buena visibilidad y espacio.'
    ],
    AMPLIA: [
      'Son avenidas amplias y hay bastante distancia entre edificios.',
      'Amplio y espacioso.'
    ],
    ANCHA: [
      'Es una avenida bastante ancha con veredas grandes.'
    ],
    ABIERTA: [
      'Me parece bastante abierta, sobre todo por el espacio que tiene hacia el puerto.'
    ],
    RÍO: [
      'Es grande y tiene el río cerca a la vista.'
    ],
    CERRADO: [
      'Los edificios son enormes, se siente cerrado.'
    ]
  },
  arg_calle2: {
    EDIFICIOS: [
      'Hay muchísimos transeúntes y edificios a los dos costados.',
      'La veo muy cargada de cosas. Con los edificios y todo el tránsito no me parece tan abierta.',
      'Mucho tránsito y edificios.',
      'Mucho espacio; se puede ver la ciudad desde distintos edificios.',
      'Es bastante cerrada, por edificios de un lado y tránsito de todos lados.',
      'Hay mucho tránsito y edificios; es una zona bastante cargada.'
    ],
    TRÁNSITO: [
      'La veo muy cargada de cosas. Con los edificios y todo el tránsito no me parece tan abierta.',
      'Mucho tránsito y edificios.',
      'Es bastante cerrada, por edificios de un lado y tránsito de todos lados.',
      'Hay mucho tránsito y edificios; es una zona bastante cargada.'
    ],
    ANCHA: [
      'Es ancha y hay bastante lugar.',
      'Es ancha y tiene mucho movimiento.'
    ],
    MOVIMIENTO: [
      'Esta avenida tiene bastante movimiento y construcciones.',
      'Es ancha y tiene mucho movimiento.'
    ],
    ESPACIO: [
      'Es abierto y hay bastante cielo y espacio.',
      'Mucho espacio; se puede ver la ciudad desde distintos edificios.'
    ],
    ABIERTO: [
      'Es abierto y hay bastante cielo y espacio.'
    ],
    CERRADA: [
      'Es bastante cerrada, por edificios de un lado y tránsito de todos lados.'
    ],
    CARGADA: [
      'La veo muy cargada de cosas. Con los edificios y todo el tránsito no me parece tan abierta.',
      'Hay mucho tránsito y edificios; es una zona bastante cargada.'
    ]
  },
  arg_calle3: {
    EDIFICIOS: [
      'Las calles se ven más cerradas por los edificios y hay bastante cosas.',
      'Esto es más encerrado, los edificios cerca.',
      'Los edificios te rodean bastante y se siente mucho tránsito; hay muchos edificios.',
      'Edificios súper pegados.',
      'Hay varios edificios de ambos lados y el espacio se ve más reducido.',
      'Es bastante cerrada, edificios de ambos lados; no hay mucho espacio.'
    ],
    CERRADA: [
      'Las calles se ven más cerradas por los edificios y hay bastante cosas.',
      'Esto es más encerrado, los edificios cerca.',
      'Es bastante cerrada, edificios de ambos lados; no hay mucho espacio.'
    ],
    APRETADA: [
      'Es una zona con muchas construcciones y se siente más apretada.',
      'Edificios súper pegados.'
    ],
    ANGOSTO: [
      'Es más angosto.'
    ],
    REDUCIDO: [
      'Hay varios edificios de ambos lados y el espacio se ve más reducido.'
    ],
    DESPEJADA: [
      'Hay partes donde se ve bastante lejos y no hay tantas cosas que tapen.',
      'Tiene algunas secciones despejadas.'
    ]
  },
  arg_calle4: {
    ANCHA: [
      'Es muy ancha y se ve despejada. Podés moverte bastante.',
      'Aunque es ancha, hay edificios y mucho movimiento.',
      'Ancha, varias cuadras; muy aireante.',
      'Es una calle; tiene una avenida muy ancha, mucha amplitud de un lado a otro.',
      'Es una calle, tiene una avenida muy ancha de un lado a otro.'
    ],
    EDIFICIOS: [
      'Aunque es ancha, hay edificios y mucho movimiento.',
      'Mucho movimiento de autos y edificios altos y edificios a los costados.',
      'Hay mucho movimiento y edificios altos.'
    ],
    MOVIMIENTO: [
      'Aunque es ancha, hay edificios y mucho movimiento.',
      'Mucho movimiento de autos y edificios altos y edificios a los costados.',
      'Hay mucho movimiento y edificios altos.'
    ],
    AMPLIA: [
      'Tiene una vereda amplia y la Av. es bastante larga.',
      'Es muy amplia, pasan muchos autos.',
      'Es una calle; tiene una avenida muy ancha, mucha amplitud de un lado a otro.'
    ],
    AUTOS: [
      'Es muy amplia, pasan muchos autos.',
      'Mucho movimiento de autos y edificios altos y edificios a los costados.'
    ],
    LARGA: [
      'Tiene una vereda amplia y la Av. es bastante larga.',
      'Tiene mucho [ilegible] y es una calle larga.'
    ],
    DESPEJADA: [
      'Es muy ancha y se ve despejada. Podés moverte bastante.'
    ]
  },
  arg_plaza_izq: {
    ESPACIO: [
      'Es una plaza grande y es espaciosa.',
      'Se ve bastante abierta, hay espacio para caminar.',
      'No es un espacio muy libre.',
      'Me parece bastante libre, tiene gran espacio y árboles.',
      'Se siente bastante abierto, espacio para caminar; se puede mirar para todos lados.',
      'Ahí tenés bastante espacio libre y se ve todo más despejado.',
      'Tiene sectores bastante marcados y no es todo un espacio libre.'
    ],
    LIBRE: [
      'No es un espacio muy libre.',
      'Me parece bastante libre, tiene gran espacio y árboles.',
      'Ahí tenés bastante espacio libre y se ve todo más despejado.',
      'Tiene sectores bastante marcados y no es todo un espacio libre.'
    ],
    ABIERTA: [
      'Se ve bastante abierta, hay espacio para caminar.',
      'Se siente bastante abierto, espacio para caminar; se puede mirar para todos lados.'
    ],
    GRANDE: [
      'Es una plaza grande y es espaciosa.',
      'Es un lugar bastante despejado, se puede ver hacia la plaza y es muy grande.'
    ],
    DESPEJADO: [
      'Es un lugar bastante despejado, se puede ver hacia la plaza y es muy grande.',
      'Ahí tenés bastante espacio libre y se ve todo más despejado.'
    ],
    AMPLIA: [
      'Me parece bastante ancha y tiene el río cerca, así no se siente apretado.',
      'Es bien amplia y tranquila.'
    ]
  },
  arg_plaza_der: {
    MONUMENTO: [
      'El monumento y los edificios que están cerca hacen que se vea cerrado.',
      'El monumento ocupa bastante lugar.',
      'Tiene espacio alrededor, podés ver desde distintos lados el monumento.',
      'El espacio es muy amplio y se puede ver alrededor del monumento.',
      'El monumento es muy grande, es como una plaza.',
      'Es muy abierto y podés acercarte al mismo monumento.'
    ],
    AMPLIO: [
      'El espacio es muy amplio y se puede ver alrededor del monumento.',
      'Podés ver todo y es muy amplio, una plaza.'
    ],
    ESPACIO: [
      'Tiene espacio alrededor, podés ver desde distintos lados el monumento.',
      'El espacio es muy amplio y se puede ver alrededor del monumento.',
      'Mucho espacio porque está rodeado de avenidas con mucho tránsito y edificios gigantes.'
    ],
    ABIERTO: [
      'Es muy abierto y podés acercarte al mismo monumento.'
    ],
    PLAZA: [
      'Podés ver todo y es muy amplio, una plaza.',
      'El monumento es muy grande, es como una plaza.'
    ],
    EDIFICIOS: [
      'El monumento y los edificios que están cerca hacen que se vea cerrado.',
      'Mucho espacio porque está rodeado de avenidas con mucho tránsito y edificios gigantes.'
    ],
    CERRADO: [
      'El monumento y los edificios que están cerca hacen que se vea cerrado.',
      'Por causa de los lados.'
    ]
  }
};

function normalizarClave(str) {
  return String(str || '').trim().toUpperCase();
}

function obtenerFrasesParaPalabra(secId, palabra) {
  const clave = normalizarClave(palabra);
  const porSector = RESPUESTAS_ENCUESTA_COMPLETAS[secId];
  if (porSector && porSector[clave] && porSector[clave].length > 0) {
    return porSector[clave];
  }
  const sec = datosSectores[secId];
  const nombreLugar = sec ? sec.nombre : secId;
  return [
    `Percepción asociada a "${clave}" al recorrer ${nombreLugar}.`,
    `Las personas encuestadas destacan "${clave}" como rasgo principal de ${nombreLugar}.`,
    `${nombreLugar}: experiencia espacial marcada por "${clave}".`,
    `Al caminar por ${nombreLugar}, la sensación de "${clave}" define la amplitud del lugar.`
  ];
}

// Posiciones exactas de los 5 edificios verticales negros visibles escalonados a la derecha de la calle diagonal
// (Slot 0 = edificio principal grande al frente abajo-derecha; Slots 1..4 = escalonados hacia atrás-izquierda)
const SLOTS_EDIFICIOS_DERECHA = [
  { left: 74.0, bottom: 10.0, width: 29.0, height: 67.0, opacity: 1.00, z: 30 },
  { left: 61.4, bottom: 12.0, width: 11.4, height: 72.0, opacity: 0.96, z: 25 },
  { left: 48.4, bottom: 34.0, width: 11.8, height: 42.0, opacity: 0.94, z: 20 },
  { left: 35.8, bottom: 55.0, width: 11.4, height: 39.0, opacity: 0.92, z: 15 },
  { left: 24.0, bottom: 74.0, width: 10.6, height: 25.0, opacity: 0.88, z: 10 }
];

let edificiosDom = [];
let edificioActivo = 0;
let ultimoScrollEdificioMs = 0;

function actualizarPosicionesEdificios() {
  const total = edificiosDom.length;
  if (total === 0) return;

  edificiosDom.forEach((el, idx) => {
    // Distancia cíclica desde el edificio principal al frente (0 = frente grande, 1..N-1 = atrás escalonados)
    const rel = (idx - edificioActivo + total) % total;
    const slot = SLOTS_EDIFICIOS_DERECHA[Math.min(rel, SLOTS_EDIFICIOS_DERECHA.length - 1)];

    if (rel === 0) {
      el.classList.add('al-frente');
    } else {
      el.classList.remove('al-frente');
    }

    el.style.left = `${slot.left}%`;
    el.style.bottom = `${slot.bottom}%`;
    el.style.width = `${slot.width}%`;
    el.style.height = `${slot.height}%`;
    el.style.opacity = rel >= SLOTS_EDIFICIOS_DERECHA.length ? '0' : String(slot.opacity);
    el.style.pointerEvents = rel >= SLOTS_EDIFICIOS_DERECHA.length ? 'none' : 'auto';
    el.style.zIndex = String(slot.z);
  });
}

function irAEdificio(idx) {
  const total = edificiosDom.length;
  if (total === 0) return;
  edificioActivo = ((idx % total) + total) % total;
  actualizarPosicionesEdificios();
}

function rotarEdificios(paso) {
  if (!perspAbierta || edificiosDom.length <= 1) return;
  irAEdificio(edificioActivo + paso);
}

function poblarFrasesPerspectiva(secId, palabra) {
  const sec = datosSectores[secId];
  const carrusel = document.getElementById('carrusel-edificios');
  const palabraCalleEl = document.getElementById('persp-palabra-calle');
  if (!sec || !carrusel) return;

  perspPalabraActual = normalizarClave(palabra);

  // Escribir la palabra seleccionada en GRANDE sobre la calle coloreada diagonal
  if (palabraCalleEl) {
    palabraCalleEl.textContent = perspPalabraActual;
    const len = perspPalabraActual.length;
    const fs = len > 11 ? 36 : (len > 8 ? 44 : 54);
    palabraCalleEl.style.fontSize = `${fs}px`;
  }

  // Crear un edificio negro por cada frase asociada a la palabra seleccionada
  const frases = obtenerFrasesParaPalabra(secId, perspPalabraActual);
  carrusel.innerHTML = '';
  edificiosDom = [];
  edificioActivo = 0;

  const regexPalabra = new RegExp(`(${perspPalabraActual.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const frag = document.createDocumentFragment();

  frases.forEach((textoFrase, idx) => {
    const edificio = document.createElement('article');
    edificio.className = 'edificio-frase';
    edificio.setAttribute('role', 'listitem');
    edificio.dataset.idx = String(idx);

    const p = document.createElement('p');
    p.className = 'edificio-frase-texto';

    // Ajustar tamaño suavemente si la frase es larga para mantener legibilidad impecable dentro del edificio negro
    const largo = textoFrase.length;
    if (largo > 140) {
      p.style.fontSize = '12.5px';
    } else if (largo > 95) {
      p.style.fontSize = '13.5px';
    }

    const htmlSeguro = textoFrase
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(regexPalabra, '<span class="frase-resaltada">$1</span>');
    p.innerHTML = htmlSeguro;

    edificio.appendChild(p);

    // Al hacer clic en cualquier edificio, pasa suavemente al frente para leer su frase
    edificio.addEventListener('click', (e) => {
      e.stopPropagation();
      irAEdificio(idx);
    });

    // Pre-posicionar cada edificio fuera del DOM para evitar saltos o bloqueos al abrir
    const slot = SLOTS_EDIFICIOS_DERECHA[Math.min(idx, SLOTS_EDIFICIOS_DERECHA.length - 1)];
    if (idx === 0) edificio.classList.add('al-frente');
    edificio.style.left = `${slot.left}%`;
    edificio.style.bottom = `${slot.bottom}%`;
    edificio.style.width = `${slot.width}%`;
    edificio.style.height = `${slot.height}%`;
    edificio.style.opacity = idx >= SLOTS_EDIFICIOS_DERECHA.length ? '0' : String(slot.opacity);
    edificio.style.pointerEvents = idx >= SLOTS_EDIFICIOS_DERECHA.length ? 'none' : 'auto';
    edificio.style.zIndex = String(slot.z);

    frag.appendChild(edificio);
    edificiosDom.push(edificio);
  });

  carrusel.appendChild(frag);
}

function marcarPalabraActivaIzquierda(secId, palabra) {
  const gSector = mapaSectoresEdificios.get(secId);
  if (!gSector) return;
  const clave = normalizarClave(palabra);
  gSector.querySelectorAll('.palabra-calle-plana').forEach(el => {
    if (normalizarClave(el.getAttribute('data-palabra')) === clave) {
      el.classList.add('palabra-activa-izq');
    } else {
      el.classList.remove('palabra-activa-izq');
    }
  });
}

function abrirVistaPerspectiva(secId, palabra) {
  const sec = datosSectores[secId];
  if (!sec || !vistaPerspectiva) return;

  const yaEstabaEnMismoSector = perspAbierta && perspSectorActual === secId;
  perspAbierta = true;
  perspSectorActual = secId;

  // Marcar la palabra seleccionada en la calle izquierda
  marcarPalabraActivaIzquierda(secId, palabra);

  if (!yaEstabaEnMismoSector) {
    // 1. Desplazar la calle seleccionada hacia la izquierda de la pantalla (sin girar el mapa)
    animarHacia(sec.enfoque.x, sec.enfoque.y, sec.enfoque.zoom, 375);

    // 2. Difuminar todo el resto del mapa y mantener 100% nítida SOLO la calle seleccionada a la izquierda
    visor.classList.add('modo-perspectiva');
    document.querySelectorAll('.elemento-hover-elevado.calle-enfoque-izq').forEach(el => {
      el.classList.remove('calle-enfoque-izq');
    });
    const elCalleSharp = document.getElementById(`hover-${secId}`);
    if (elCalleSharp) elCalleSharp.classList.add('calle-enfoque-izq');

    // 3. Aplicar color sólido de la calle al panel derecho
    vistaPerspectiva.style.setProperty('--color-calle', sec.color);
    const calzadaEl = document.getElementById('persp-calzada');
    if (calzadaEl) calzadaEl.setAttribute('fill', sec.color);

    vistaPerspectiva.classList.add('abierta');
    vistaPerspectiva.setAttribute('aria-hidden', 'false');

    // 4. Mostrar el 4° punto en el menú kebab y marcarlo activo
    const kebabPunto4 = document.getElementById('kebab-punto-4');
    if (kebabPunto4) {
      kebabPunto4.classList.remove('kebab-oculto');
      kebabPunto4.setAttribute('aria-hidden', 'false');
    }
    actualizarKebab(4);
  }

  // Cargar la palabra en grande sobre la calle y los edificios negros con frases a la derecha
  poblarFrasesPerspectiva(secId, palabra);
}

function cerrarVistaPerspectiva() {
  if (!vistaPerspectiva) return;
  const secAnterior = perspSectorActual;
  perspAbierta = false;
  perspAnimando = false;
  vistaPerspectiva.classList.remove('abierta');
  vistaPerspectiva.setAttribute('aria-hidden', 'true');

  // Quitar difuminado del mapa y marcas de enfoque lateral
  visor.classList.remove('modo-perspectiva');
  document.querySelectorAll('.elemento-hover-elevado.calle-enfoque-izq').forEach(el => {
    el.classList.remove('calle-enfoque-izq');
  });
  document.querySelectorAll('.palabra-calle-plana.palabra-activa-izq').forEach(el => {
    el.classList.remove('palabra-activa-izq');
  });

  // Volver a centrar suavemente la calle seleccionada en el mapa plano
  if (sectorSeleccionado && datosSectores[sectorSeleccionado]) {
    const sec = datosSectores[sectorSeleccionado];
    animarHacia(sec.enfoque.x, sec.enfoque.y, sec.enfoque.zoom, PIVOT_BASE);
  } else if (secAnterior) {
    animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);
  }

  // Mantener activo el 4° punto si el usuario sigue explorando un país fijado
  if (paisFijado) {
    actualizarKebab(4);
  } else {
    const kebabPunto4 = document.getElementById('kebab-punto-4');
    if (kebabPunto4) {
      kebabPunto4.classList.add('kebab-oculto');
      kebabPunto4.setAttribute('aria-hidden', 'true');
    }
    actualizarKebab(3);
  }
}

if (vistaPerspectiva) {
  vistaPerspectiva.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!perspAbierta) return;
    // Al presionar el fondo (fuera de los edificios y la calle diagonal), salir y volver a la calle con palabras
    if (
      !e.target.closest('.edificio-frase') &&
      !e.target.closest('#persp-calzada') &&
      !e.target.closest('#persp-palabra-calle')
    ) {
      cerrarVistaPerspectiva();
    }
  });

  // Scroll del mouse / trackpad para avanzar y rotar los edificios fluidamente
  vistaPerspectiva.addEventListener('wheel', (e) => {
    if (!perspAbierta) return;
    e.preventDefault();
    const ahora = Date.now();
    if (ahora - ultimoScrollEdificioMs < 130) return;
    if (Math.abs(e.deltaY) < 6) return;
    ultimoScrollEdificioMs = ahora;
    rotarEdificios(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  vistaPerspectiva.addEventListener('touchstart', (e) => {
    if (!perspAbierta || !e.touches || !e.touches[0]) return;
    perspTouchY = e.touches[0].clientY;
  }, { passive: true });

  vistaPerspectiva.addEventListener('touchmove', (e) => {
    if (!perspAbierta || perspTouchY === null || !e.touches || !e.touches[0]) return;
    const y = e.touches[0].clientY;
    const diff = y - perspTouchY;
    if (Math.abs(diff) >= 48) {
      rotarEdificios(diff > 0 ? 1 : -1);
      perspTouchY = y;
    }
  }, { passive: true });

  vistaPerspectiva.addEventListener('touchend', () => {
    perspTouchY = null;
  }, { passive: true });
}

window.addEventListener('keydown', (e) => {
  if (!perspAbierta) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'PageUp' || e.key === ' ') {
    e.preventDefault();
    rotarEdificios(1);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'PageDown') {
    e.preventDefault();
    rotarEdificios(-1);
  }
});
