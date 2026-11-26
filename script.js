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
    contencion: 7,
    cruce: 7,
    apertura: 1,
    enfoque: { x: 814, y: 488, zoom: 2.35 },
    descripcion: '47% percibe contención y 47% cruce perceptivo. Es un corredor continuo de fachadas patrimoniales que canalizan el flujo peatonal conectando Plaza Echaurren con Plaza Sotomayor bajo un enmarque espacial constante.'
  },
  blanco: {
    nombre: 'Calle Blanco',
    tipo: 'CALLE DE VALPARAÍSO',
    tipoGeom: 'calle',
    color: '#F17149',
    contencion: 11,
    cruce: 3,
    apertura: 1,
    enfoque: { x: 902, y: 386, zoom: 2.35 },
    descripcion: '11 de 15 personas perciben contención. Vía comercial histórica de alta densidad, definida por bloques de gran masa construida y una línea de cornisa continua y homogénea a ambos lados.'
  },
  errazuriz: {
    nombre: 'Avenida Errázuriz',
    tipo: 'AVENIDA COSTERA',
    tipoGeom: 'calle',
    color: '#AA918A',
    contencion: 5,
    cruce: 6,
    apertura: 4,
    enfoque: { x: 1166, y: 511, zoom: 2.10 },
    descripcion: 'Avenida ancha junto a la faja ferroviaria y el mar; ofrece horizontes abiertos que equilibran la contención de los edificios comerciales con el desahogo visual hacia el puerto.'
  },
  sotomayor: {
    nombre: 'Plaza Sotomayor',
    tipo: 'GRAN EXPLANADA CÍVICA',
    tipoGeom: 'area',
    color: '#63B1C9',
    contencion: 1,
    cruce: 2,
    apertura: 12,
    enfoque: { x: 929, y: 776, zoom: 2.3 },
    guias: [
      [[988, 684], [1042, 772]],
      [[1042, 772], [869, 895]],
      [[869, 895], [817, 755]],
      [[817, 755], [988, 684]]
    ],
    descripcion: '12 de 15 personas perciben apertura. Gran plaza cívica abierta en dirección al mar; la amplia distancia entre edificios y la ausencia de techumbre generan una visión despejada del cielo y del puerto.'
  },
  monumento: {
    nombre: 'Monumento a los Héroes',
    tipo: 'EXPLANADA CONMEMORATIVA',
    tipoGeom: 'area',
    color: '#86A1A9',
    contencion: 2,
    cruce: 4,
    apertura: 9,
    enfoque: { x: 1066, y: 696, zoom: 2.65 },
    guias: [
      [[1085, 633], [1131, 706]],
      [[1131, 706], [1048, 759]],
      [[1048, 759], [1001, 686]],
      [[1001, 686], [1085, 633]]
    ],
    descripcion: '9 de 15 personas perciben apertura. Plataforma conmemorativa central de Plaza Sotomayor que articula el cruce hacia los muelles y la estación, funcionando como bisagra entre la tierra y el mar.'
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
    descripcion: '15 de 15 personas perciben apertura absoluta. Ausencia total de obstáculos construidos hacia la bahía; máxima amplitud espacial con horizonte marítimo despejado y brisa marina directa.'
  },
  echaurren: {
    nombre: 'Plaza Echaurren',
    tipo: 'PLAZA HISTÓRICA',
    tipoGeom: 'area',
    color: '#7BA7B4',
    contencion: 2,
    cruce: 3,
    apertura: 10,
    enfoque: { x: 637, y: 263, zoom: 2.65 },
    guias: [
      [[535, 263], [566, 330]],
      [[566, 330], [735, 269]],
      [[735, 269], [714, 190]],
      [[714, 190], [535, 263]]
    ],
    descripcion: '10 de 15 personas perciben apertura. Espacio público fundacional del puerto; su centro arbolado interrumpe la compacidad del tejido urbano inmediato, aportando una pausa de ventilación y luz.'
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
    maskEl.appendChild(crearSVG('use', { href: '#mask-manzanas-negro' }));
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
        { texto: 'OSCURA',    peso: 'light' },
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
      gPalabra.style.transitionDelay = `${animIdx * 28 + 35}ms`;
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
        [{ texto: 'ESPACIOSO', peso: 'regular', size: 11.0 }, { texto: 'FERIA',   peso: 'light',   size: 9.8 }]
      ]
    },
    monumento: {
      cx: 1066, cy: 696, ang: -32.5, hGap: 4.5, vGap: 4.5,
      rows: [
        [{ texto: 'RODEADO',   peso: 'regular', size: 7.6 }],
        [{ texto: 'EDIFICIOS', peso: 'bold',    size: 10.2 }],
        [{ texto: 'AMPLIO',    peso: 'regular', size: 7.4 }, { texto: 'ABIERTO',   peso: 'regular', size: 7.4 }],
        [{ texto: 'EXTENSO',   peso: 'light',   size: 6.6 }, { texto: 'ENCERRADO', peso: 'light',   size: 6.6 }]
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
        gPalabra.style.transitionDelay = `${animIdx * 28 + 35}ms`;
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
  const f = 0.16;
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

  const pctContVal = (sec.contencion / TOTAL_ENCUESTAS) * 100;
  const pctCrucVal = (sec.cruce / TOTAL_ENCUESTAS) * 100;
  const pctAperVal = (sec.apertura / TOTAL_ENCUESTAS) * 100;

  ttBarContencion.style.width = `${pctContVal}%`;
  ttBarCruce.style.width = `${pctCrucVal}%`;
  ttBarApertura.style.width = `${pctAperVal}%`;

  if (pctAperVal > 0 && pctContVal === 0 && pctCrucVal === 0) {
    ttTxtPrincipal.textContent = `${pctAperVal.toFixed(1)}% Apertura 0.0% Contención`;
    ttTxtSecundario.textContent = '';
  } else if (pctContVal === 100) {
    ttTxtPrincipal.textContent = `${pctContVal.toFixed(1)}% Contención`;
    ttTxtSecundario.textContent = '';
  } else if (pctContVal >= pctAperVal) {
    ttTxtPrincipal.textContent = `${pctContVal.toFixed(1)}% Contención`;
    ttTxtSecundario.textContent = pctCrucVal > 0 ? `${pctCrucVal.toFixed(1)}% Cruce` : `${pctAperVal.toFixed(1)}% Apertura`;
  } else {
    ttTxtPrincipal.textContent = `${pctAperVal.toFixed(1)}% Apertura`;
    ttTxtSecundario.textContent = pctCrucVal > 0 ? `${pctCrucVal.toFixed(1)}% Cruce` : `${pctContVal.toFixed(1)}% Contención`;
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
  if (sectorSeleccionado) return; // En modo enfoque no elevar calles de fondo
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
  // Si ya está seleccionado, hacer clic nuevamente deselecciona y aleja la cámara a vista general
  if (sectorSeleccionado === secId) {
    deseleccionarSector();
    animarHacia(VISTA_BASE.x, VISTA_BASE.y, VISTA_BASE.zoom, PIVOT_BASE);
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
      gEd.classList.add('activo');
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
  if (e.target.closest('.hit-interactivo') || e.target.closest('.palabra-calle-plana') || e.target.closest('#panel-info')) return;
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
    timerPasosP1 = setTimeout(animarPasosP1, 190);
  } else {
    // Los pasos llegaron a la esquina inferior derecha.
    // Pausa prolongada para leer y contemplar el título con tranquilidad:
    timerAutoAvance = setTimeout(() => {
      if (paginaActual === 1) {
        irAPagina(2);
      }
    }, 2400);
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

function irAPagina(numPagina, esManual = false) {
  limpiarTimersIntro();
  actualizarKebab(numPagina);

  if (numPagina === 1) {
    introActiva = true;
    pantallaIntro.classList.remove('oculta');
    pantallaIntro.style.display = 'flex';
    pantallaIntro.style.pointerEvents = 'auto';
    requestAnimationFrame(() => {
      pantallaIntro.style.opacity = '1';
    });

    vistaP3P4.classList.remove('activa');
    vistaP2.classList.add('activa');

    // Resetear huellas de ambas páginas
    huellasP1.forEach(h => h.classList.remove('visible', 'pisando', 'desvanecida'));
    huellasP2.forEach(h => h.classList.add('desvanecida'));

    pasoP1 = 0;
    timerPasosP1 = setTimeout(animarPasosP1, 350);

  } else if (numPagina === 2) {
    introActiva = true;
    pantallaIntro.classList.remove('oculta');
    pantallaIntro.style.display = 'flex';
    pantallaIntro.style.pointerEvents = 'auto';
    requestAnimationFrame(() => {
      pantallaIntro.style.opacity = '1';
    });

    huellasP1.forEach(h => h.classList.add('desvanecida'));

    vistaP2.classList.remove('activa');
    vistaP3P4.classList.add('activa');

    huellasP2.forEach(h => h.classList.remove('visible', 'pisando', 'desvanecida'));

    pasoP2 = 0;
    timerPasosP2 = setTimeout(animarPasosP2, 350);

  } else if (numPagina === 3) {
    cerrarIntro();
  }
}

function cerrarIntro() {
  introActiva = false;
  limpiarTimersIntro();
  actualizarKebab(3);
  pantallaIntro.style.pointerEvents = 'none';
  pantallaIntro.style.opacity = '0';
  setTimeout(() => {
    pantallaIntro.classList.add('oculta');
  }, 700);
}

// Iniciar secuencia en Página 1 tras 300ms
setTimeout(() => irAPagina(1), 300);

// Navegación interactiva mediante los botones del menú kebab
puntosKebab.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const pag = parseInt(btn.dataset.pagina, 10);
    if (pag === 4) return;
    if (perspAbierta) {
      cerrarVistaPerspectiva();
      if (pag === 3) return;
    }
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

// Base de respuestas completas por sector y palabra clave
// (Estructura lista para cargar las frases textuales exactas que adjunte el usuario)
const RESPUESTAS_ENCUESTA_COMPLETAS = {
  serrano: {
    EDIFICIOS: [
      'Los edificios altos a ambos lados encierran completamente el recorrido.',
      'La altura continua de los edificios hace sentir un espacio muy contenido.',
      'Edificios antiguos y muy cercanos entre sí marcan todo el paso.',
      'Se siente rodeado por edificios de cuatro y cinco pisos sin pausa.',
      'La verticalidad de los edificios domina la vista al caminar por Serrano.',
      'Edificios pegados uno al otro generan una sensación fuerte de resguardo.'
    ],
    FACHADAS: [
      'Fachadas continuas que acompañan toda la calle sin dejar vacíos.',
      'Las fachadas patrimoniales contienen el espacio y guían la mirada.',
      'Muro continuo de fachadas antiguas muy próximas al peatón.'
    ],
    ANGOSTO: [
      'Perfil muy angosto que intensifica la sensación de contención.',
      'Calle angosta donde los muros se sienten encima al caminar.',
      'El ancho reducido de la calle acentúa el cobijo urbano.'
    ],
    CERRADO: [
      'Se percibe un espacio cerrado y protegido del exterior.',
      'Sensación de estar encerrado entre muros altos y continuos.',
      'Un tramo cerrado que apenas deja ver el cielo arriba.'
    ],
    PASILLO: [
      'Funciona como un pasillo urbano largo y contenido.',
      'Un corredor estrecho que conduce directo hacia Plaza Sotomayor.'
    ],
    CONTINUA: [
      'Continuidad total de las construcciones sin interrupciones.',
      'Línea continua de edificios que mantiene un mismo ritmo espacial.'
    ],
    ALTOS: [
      'Muros muy altos en proporción al ancho de la calzada.',
      'Construcciones altas que proyectan sombra y contención constante.'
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

// Construir edificios 2D semitransparentes en perspectiva a ambos lados de la calle
function construirEdificiosPerspectiva2D(sec, scrollNorm = 0) {
  if (!perspEdificiosIzq || !perspEdificiosDer) return;
  while (perspEdificiosIzq.firstChild) perspEdificiosIzq.removeChild(perspEdificiosIzq.firstChild);
  while (perspEdificiosDer.firstChild) perspEdificiosDer.removeChild(perspEdificiosDer.firstChild);

  const color = sec.color || '#F17149';
  const ratioCont = sec.contencion / TOTAL_ENCUESTAS; // 1.0 en Serrano, 0.0 en Muelle Prat
  const vpX = 960;
  const vpY = 340;

  // Altura grande de los edificios 2D según contención del sector
  const escalaAltura = 0.48 + 0.72 * Math.pow(ratioCont, 0.6);
  const numBloques = 7;

  // Desplazamiento sutil en profundidad al scrollear (efecto caminar por la calle)
  const faseScroll = (scrollNorm * 1.4) % 1;

  function renderLado(gContenedor, esDerecha) {
    const dir = esDerecha ? 1 : -1;
    // Borde de calzada en y=1080 está en x=300 (izq) o x=1620 (der) -> dx desde vpX = 660
    const bordeBaseDx = 660;
    const roadTopDx = ANCHO_TOPE_CALLE_PERSP[perspSectorActual] || 66;

    // Dibujar desde el fondo hacia el frente para correcta superposición
    for (let i = numBloques - 1; i >= 0; i--) {
      // Profundidad continua sin separación entre edificios contiguos
      const baseT = (i + faseScroll) / numBloques;
      const tFar = Math.max(0.04, Math.pow(baseT, 1.55));
      const tNear = Math.min(1.22, Math.pow((i + 1.005 + faseScroll) / numBloques, 1.55));
      if (tNear <= tFar + 0.01) continue;

      // Posición de base de la fachada junto a la acera
      const xFar = vpX + dir * (roadTopDx + (bordeBaseDx - roadTopDx) * tFar);
      const yFarBot = vpY + (1080 - vpY) * tFar;
      const xNear = vpX + dir * (roadTopDx + (bordeBaseDx - roadTopDx) * tNear);
      const yNearBot = vpY + (1080 - vpY) * tNear;

      // Variación arquitectónica determinista de altura por bloque
      const variacion = 0.82 + ((i * 37 + (esDerecha ? 13 : 5)) % 5) * 0.12;
      // En Errázuriz el lado derecho es más abierto hacia el mar/puerto
      const factorLado = (perspSectorActual === 'errazuriz' && esDerecha) ? 0.35 : 1.0;
      const hUnit = 780 * escalaAltura * variacion * factorLado;

      const yFarTop = yFarBot - hUnit * tFar;
      const yNearTop = yNearBot - hUnit * tNear;

      // Opacidad semitransparente escalonada por profundidad (más tenue al fondo)
      const opLateral = (0.16 + 0.26 * Math.min(1, tNear)).toFixed(3);
      const opBorde = (0.28 + 0.30 * Math.min(1, tNear)).toFixed(3);

      // 1. Muro único 2D en perspectiva (una sola pared plana mirando hacia la calle, sin volumen 3D)
      const ptsLateral = `${xFar.toFixed(1)},${yFarBot.toFixed(1)} ${xFar.toFixed(1)},${yFarTop.toFixed(1)} ${xNear.toFixed(1)},${yNearTop.toFixed(1)} ${xNear.toFixed(1)},${yNearBot.toFixed(1)}`;
      gContenedor.appendChild(crearSVG('polygon', {
        points: ptsLateral,
        fill: color,
        'fill-opacity': opLateral,
        stroke: color,
        'stroke-opacity': opBorde,
        'stroke-width': (1.0 + 1.2 * tNear).toFixed(1)
      }));

      // 2. Ventanas 2D sutiles en perspectiva sobre la pared plana (si el edificio es suficientemente alto)
      if (hUnit * tNear > 55) {
        const pisos = Math.max(2, Math.min(4, Math.round(3.5 * escalaAltura)));
        for (let p = 0; p < pisos; p++) {
          const fracY1 = 0.16 + (p / pisos) * 0.64;
          const fracY2 = fracY1 + (0.42 / pisos);
          for (let col = 0; col < 2; col++) {
            const fracX1 = 0.18 + col * 0.36;
            const fracX2 = fracX1 + 0.24;

            const wx1 = xFar + (xNear - xFar) * fracX1;
            const wx2 = xFar + (xNear - xFar) * fracX2;
            const wy1Top = (yFarTop + (yNearTop - yFarTop) * fracX1) + ((yFarBot - yFarTop) + ((yNearBot - yNearTop) - (yFarBot - yFarTop)) * fracX1) * fracY1;
            const wy1Bot = (yFarTop + (yNearTop - yFarTop) * fracX1) + ((yFarBot - yFarTop) + ((yNearBot - yNearTop) - (yFarBot - yFarTop)) * fracX1) * fracY2;
            const wy2Top = (yFarTop + (yNearTop - yFarTop) * fracX2) + ((yFarBot - yFarTop) + ((yNearBot - yNearTop) - (yFarBot - yFarTop)) * fracX2) * fracY1;
            const wy2Bot = (yFarTop + (yNearTop - yFarTop) * fracX2) + ((yFarBot - yFarTop) + ((yNearBot - yNearTop) - (yFarBot - yFarTop)) * fracX2) * fracY2;

            gContenedor.appendChild(crearSVG('polygon', {
              points: `${wx1.toFixed(1)},${wy1Top.toFixed(1)} ${wx2.toFixed(1)},${wy2Top.toFixed(1)} ${wx2.toFixed(1)},${wy2Bot.toFixed(1)} ${wx1.toFixed(1)},${wy1Bot.toFixed(1)}`,
              fill: '#ffffff',
              'fill-opacity': (0.28 + 0.24 * Math.min(1, tNear)).toFixed(2),
              stroke: color,
              'stroke-opacity': (0.25 * Math.min(1, tNear)).toFixed(2),
              'stroke-width': '0.8'
            }));
          }
        }
      }
    }
  }

  renderLado(perspEdificiosIzq, false);
  renderLado(perspEdificiosDer, true);
}

let perspBaseY = 0;

// Mitad del ancho superior (en y=340) de la calle en perspectiva para igualar el grosor real de la calle en el mapa
const ANCHO_TOPE_CALLE_PERSP = {
  serrano:   68,
  cochrane:  58,
  blanco:    58,
  errazuriz: 108,
  sotomayor: 96,
  monumento: 86,
  echaurren: 94,
  muelle:    96
};

// Ángulo de alineación del mapa de fondo para que el sentido de cada calle/espacio quede vertical tras la perspectiva
const ANGULO_ALINEACION_MAPA = {
  serrano:   23.8,
  cochrane:  22.8,
  blanco:    17.9,
  errazuriz: 28.9,
  sotomayor: -60.0,
  monumento: -57.5,
  echaurren: -69.0,
  muelle:    -51.5
};

function aplicarScrollPerspectiva() {
  if (!listaFrasesCalle) return;
  // Base abajo en la primera frase (scroll=0); al scrollear hacia arriba el bloque baja mostrando las frases superiores
  listaFrasesCalle.style.transform = `translate3d(0, ${(perspBaseY + perspScrollActual).toFixed(2)}px, 0)`;

  const norm = perspScrollMax > 0 ? Math.max(0, Math.min(1, perspScrollActual / perspScrollMax)) : 0;
  if (perspSectorActual && datosSectores[perspSectorActual]) {
    construirEdificiosPerspectiva2D(datosSectores[perspSectorActual], norm);
  }
}

function loopScrollPerspectiva() {
  if (!perspAbierta) {
    perspAnimando = false;
    return;
  }
  const diff = perspScrollDestino - perspScrollActual;
  if (Math.abs(diff) > 0.35) {
    perspScrollActual += diff * 0.14;
    aplicarScrollPerspectiva();
    requestAnimationFrame(loopScrollPerspectiva);
  } else {
    perspScrollActual = perspScrollDestino;
    aplicarScrollPerspectiva();
    perspAnimando = false;
  }
}

function desplazarPerspectiva(deltaY) {
  if (!perspAbierta) return;
  perspScrollDestino = Math.max(0, Math.min(perspScrollMax, perspScrollDestino + deltaY));
  if (!perspAnimando) {
    perspAnimando = true;
    requestAnimationFrame(loopScrollPerspectiva);
  }
}

function poblarFrasesPerspectiva(secId, palabra) {
  const sec = datosSectores[secId];
  if (!sec || !listaFrasesCalle) return;

  perspPalabraActual = normalizarClave(palabra);

  // Renderizar únicamente las frases completas separadas (column-reverse: 1ª frase abajo, últimas arriba)
  const frases = obtenerFrasesParaPalabra(secId, perspPalabraActual);
  listaFrasesCalle.innerHTML = '';

  const regexPalabra = new RegExp(`(${perspPalabraActual.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');

  frases.forEach((textoFrase) => {
    const p = document.createElement('p');
    p.className = 'frase-perspectiva';
    const htmlSeguro = textoFrase
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(regexPalabra, '<span class="frase-resaltada">$1</span>');
    p.innerHTML = htmlSeguro;
    listaFrasesCalle.appendChild(p);
  });

  // Iniciar con la primera frase abajo en primer plano (tope inferior = 0) y tope superior en la última frase
  perspScrollActual = 0;
  perspScrollDestino = 0;

  requestAnimationFrame(() => {
    const primeraFrase = listaFrasesCalle.firstElementChild; // Abajo en column-reverse
    const ultimaFrase = listaFrasesCalle.lastElementChild;   // Arriba en column-reverse
    // En coordenadas 2x (scale 0.5 + rotateX 58deg, perspective 620px),
    // y ≈ 760px proyecta justo en la zona inferior visible de la pantalla
    const altoVisible = Math.min(780, Math.max(520, (window.innerHeight || 900) * 0.84));

    if (primeraFrase && ultimaFrase) {
      const fondoPrimera = primeraFrase.offsetTop + primeraFrase.offsetHeight + 16;
      // Posicionar la primera frase justo abajo en primer plano (tope inferior en scroll = 0)
      perspBaseY = altoVisible - fondoPrimera;
      // Al llegar a perspScrollMax, la última frase queda centrada en la zona visible sin pasarse
      const yFinalUltima = altoVisible * 0.58;
      perspScrollMax = Math.max(0, yFinalUltima - (perspBaseY + ultimaFrase.offsetTop));
    } else {
      perspBaseY = 0;
      perspScrollMax = 0;
    }
    aplicarScrollPerspectiva();
  });
}

function abrirVistaPerspectiva(secId, palabra) {
  const sec = datosSectores[secId];
  if (!sec || !vistaPerspectiva) return;

  perspAbierta = true;
  perspSectorActual = secId;

  // Alinear el mapa de fondo con el sentido exacto de la calle o espacio seleccionado
  const angMapa = ANGULO_ALINEACION_MAPA[secId] || 0;
  if (mapaSvg) {
    mapaSvg.style.transform = `rotate(${angMapa}deg) scale(1.22)`;
  }

  // Ajustar el ancho superior de la calle en perspectiva para que coincida con el grosor de la calle del mapa
  const roadTopDx = ANCHO_TOPE_CALLE_PERSP[secId] || 66;
  const calzadaEl = document.getElementById('persp-calzada');
  if (calzadaEl) {
    calzadaEl.setAttribute('points', `${960 - roadTopDx},340 ${960 + roadTopDx},340 1620,1080 300,1080`);
  }
  const pistaEl = document.getElementById('pista-frases-3d');
  if (pistaEl) {
    const leftTopPct = (((960 - roadTopDx) / 1920) * 100).toFixed(2);
    const rightTopPct = (((960 + roadTopDx) / 1920) * 100).toFixed(2);
    const polyClip = `polygon(${leftTopPct}% 31.5%, ${rightTopPct}% 31.5%, 83.4% 100%, 16.6% 100%)`;
    pistaEl.style.clipPath = polyClip;
    pistaEl.style.webkitClipPath = polyClip;
  }

  // Aplicar color sólido de la calle a toda la escena en perspectiva
  vistaPerspectiva.style.setProperty('--color-calle', sec.color);
  if (perspStopTop) perspStopTop.setAttribute('stop-color', sec.color);
  if (perspStopMid) perspStopMid.setAttribute('stop-color', sec.color);
  if (perspStopBot) perspStopBot.setAttribute('stop-color', sec.color);

  poblarFrasesPerspectiva(secId, palabra);
  construirEdificiosPerspectiva2D(sec, 0);

  vistaPerspectiva.classList.add('abierta');
  vistaPerspectiva.setAttribute('aria-hidden', 'false');

  // Mostrar el 4° punto en el menú kebab y marcarlo activo
  const kebabPunto4 = document.getElementById('kebab-punto-4');
  if (kebabPunto4) {
    kebabPunto4.classList.remove('kebab-oculto');
    kebabPunto4.setAttribute('aria-hidden', 'false');
  }
  actualizarKebab(4);
}

function cerrarVistaPerspectiva() {
  if (!vistaPerspectiva) return;
  perspAbierta = false;
  perspAnimando = false;
  vistaPerspectiva.classList.remove('abierta');
  vistaPerspectiva.setAttribute('aria-hidden', 'true');

  // Restaurar el mapa de fondo a su orientación original sin giro
  if (mapaSvg) {
    mapaSvg.style.transform = '';
  }

  // Ocultar el 4° punto y volver a marcar activo el 3° punto (mapa plano)
  const kebabPunto4 = document.getElementById('kebab-punto-4');
  if (kebabPunto4) {
    kebabPunto4.classList.add('kebab-oculto');
    kebabPunto4.setAttribute('aria-hidden', 'true');
  }
  actualizarKebab(3);
}

if (vistaPerspectiva) {
  // Hacer clic en la pantalla (o pulsar Escape) vuelve directamente a la calle en zoom con las palabras
  vistaPerspectiva.addEventListener('click', (e) => {
    if (!perspAbierta) return;
    if (e.target.closest('#menu-kebab')) return;
    e.stopPropagation();
    cerrarVistaPerspectiva();
  });

  // Scroll hacia arriba (deltaY < 0) avanza hacia las frases superiores; scroll hacia abajo vuelve a la 1ª frase
  vistaPerspectiva.addEventListener('wheel', (e) => {
    if (!perspAbierta) return;
    e.preventDefault();
    desplazarPerspectiva(-e.deltaY * 2.1);
  }, { passive: false });

  vistaPerspectiva.addEventListener('touchstart', (e) => {
    if (!perspAbierta || !e.touches || !e.touches[0]) return;
    perspTouchY = e.touches[0].clientY;
  }, { passive: true });

  vistaPerspectiva.addEventListener('touchmove', (e) => {
    if (!perspAbierta || perspTouchY === null || !e.touches || !e.touches[0]) return;
    const y = e.touches[0].clientY;
    const delta = (y - perspTouchY) * 3.2;
    perspTouchY = y;
    desplazarPerspectiva(delta);
  }, { passive: true });

  vistaPerspectiva.addEventListener('touchend', () => {
    perspTouchY = null;
  }, { passive: true });
}

window.addEventListener('keydown', (e) => {
  if (!perspAbierta) return;
  if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === ' ') {
    e.preventDefault();
    desplazarPerspectiva(260);
  } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault();
    desplazarPerspectiva(-260);
  }
});
