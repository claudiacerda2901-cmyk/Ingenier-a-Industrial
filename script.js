// script.js

// 1) Define tu malla con prerrequisitos (Ingeniería Civil Industrial - UOH)
const cursos = [
  // Semestre 1 (sin prerrequisitos)
  { code: 'Precálculo',                           sem: 1, col: 1, type: 'common',    name: 'Precálculo',                           prereqs: [], credits: 6 },
  { code: 'Intr. a matemáticas discretas',        sem: 1, col: 2, type: 'common',    name: 'Intr. a matemáticas discretas',        prereqs: [], credits: 6 },
  { code: 'Herramientas computacionales',         sem: 1, col: 3, type: 'common',    name: 'Herramientas computacionales',         prereqs: [], credits: 3 },
  { code: 'Ciencias aplicadas a la ingeniería',   sem: 1, col: 4, type: 'common',    name: 'Ciencias aplicadas a la ingeniería',   prereqs: [], credits: 6 },
  { code: 'Comunicación oral y escrita',          sem: 1, col: 5, type: 'common',    name: 'Comunicación oral y escrita',          prereqs: [], credits: 3 },
  { code: 'Introducción a la ingeniería',         sem: 1, col: 6, type: 'common',    name: 'Introducción a la ingeniería',         prereqs: [], credits: 6 },

  // Semestre 2
  { code: 'Cálculo diferencial e integral',       sem: 2, col: 1, type: 'common',    name: 'Cálculo diferencial e integral',       prereqs: ['Precálculo'], credits: 6 },
  { code: 'Álgebra lineal',                       sem: 2, col: 2, type: 'common',    name: 'Álgebra lineal',                       prereqs: ['Intr. a matemáticas discretas'], credits: 6 },
  { code: 'Programación',                         sem: 2, col: 3, type: 'common',    name: 'Programación',                         prereqs: ['Herramientas computacionales'], credits: 5 },
  { code: 'Química',                              sem: 2, col: 4, type: 'common',    name: 'Química',                              prereqs: ['Ciencias aplicadas a la ingeniería'], credits: 4 },
  { code: 'Física I',                             sem: 2, col: 5, type: 'common',    name: 'Física I',                             prereqs: ['Precálculo', 'Ciencias aplicadas a la ingeniería'], credits: 6 },
  { code: 'Inglés 1 / F.G.',                      sem: 2, col: 6, type: 'common',    name: 'Inglés 1 / F.G.',                      prereqs: [], credits: 3 },

  // Semestre 3
  { code: 'Cálculo avanzado',                     sem: 3, col: 1, type: 'common',    name: 'Cálculo avanzado',                     prereqs: ['Cálculo diferencial e integral', 'Álgebra lineal'], credits: 6 },
  { code: 'Ecuaciones diferenciales',             sem: 3, col: 2, type: 'common',    name: 'Ecuaciones diferenciales',             prereqs: ['Álgebra lineal', 'Cálculo diferencial e integral'], credits: 6 },
  { code: 'Física y tecnología',                  sem: 3, col: 3, type: 'specialty', name: 'Física y tecnología',                  prereqs: ['Herramientas computacionales', 'Física I'], credits: 6 },
  { code: 'Taller de industrias',                 sem: 3, col: 4, type: 'specialty', name: 'Taller de industrias',                 prereqs: ['Química', 'Introducción a la ingeniería'], credits: 3 },
  { code: 'Física II',                            sem: 3, col: 5, type: 'common',    name: 'Física II',                            prereqs: ['Cálculo diferencial e integral', 'Física I'], credits: 6 },
  { code: 'Inglés 2 / F.G.',                      sem: 3, col: 6, type: 'common',    name: 'Inglés 2 / F.G.',                      prereqs: ['Inglés 1 / F.G.'], credits: 3 },

  // Semestre 4
  { code: 'Probabilidad y estadística',           sem: 4, col: 1, type: 'common',    name: 'Probabilidad y estadística',           prereqs: ['Cálculo diferencial e integral', 'Álgebra lineal'], credits: 6 },
  { code: 'Métodos numéricos',                    sem: 4, col: 2, type: 'common',    name: 'Métodos numéricos',                    prereqs: ['Ecuaciones diferenciales', 'Programación'], credits: 6 },
  { code: 'Termodinámica',                        sem: 4, col: 3, type: 'common',    name: 'Termodinámica',                        prereqs: ['Cálculo avanzado', 'Química', 'Física II'], credits: 6 },
  { code: 'Economía industrial',                  sem: 4, col: 4, type: 'common',    name: 'Economía industrial',                  prereqs: ['Cálculo avanzado', 'Taller de industrias'], credits: 6 },
  { code: 'Ética y R.S. en ingeniería',           sem: 4, col: 5, type: 'common',    name: 'Ética y R.S. en ingeniería',           prereqs: ['Comunicación oral y escrita', 'Introducción a la ingeniería'], credits: 3 },
  { code: 'Inglés 3 / F.G. / Proyecto',           sem: 4, col: 6, type: 'common',    name: 'Inglés 3 / F.G. / Proyecto',           prereqs: ['Inglés 2 / F.G.'], credits: 3 },

  // Semestre 5
  { code: 'Minería de datos (ING)',               sem: 5, col: 1, type: 'specialty', name: 'Minería de datos (ING)',               prereqs: ['Probabilidad y estadística', 'Programación'], credits: 6 },
  { code: 'Ingeniería de marketing',              sem: 5, col: 2, type: 'specialty', name: 'Ingeniería de marketing',              prereqs: ['Probabilidad y estadística', 'Economía industrial'], credits: 6 },
  { code: 'Optimización',                         sem: 5, col: 3, type: 'specialty', name: 'Optimización',                         prereqs: ['Álgebra lineal', 'Métodos numéricos'], credits: 6 },
  { code: 'Ingeniería de procesos y diseño',      sem: 5, col: 4, type: 'specialty', name: 'Ingeniería de procesos y diseño',      prereqs: ['Termodinámica', 'Taller de industrias'], credits: 6 },
  { code: 'Legislación en ing. y medio ambiente', sem: 5, col: 5, type: 'common',    name: 'Legislación en ing. y medio ambiente', prereqs: ['Ética y R.S. en ingeniería'], credits: 3 },
  { code: 'Inglés 4',                             sem: 5, col: 6, type: 'common',    name: 'Inglés 4',                             prereqs: ['Inglés 3 / F.G. / Proyecto'], credits: 3 },

  // Semestre 6
  { code: 'Contabilidad y finanzas',              sem: 6, col: 1, type: 'specialty', name: 'Contabilidad y finanzas',              prereqs: ['Economía industrial'], credits: 6 },
  { code: 'Tecnología de inf. y automatización',  sem: 6, col: 2, type: 'specialty', name: 'Tecnología de inf. y automatización',  prereqs: ['Minería de datos (ING)', 'Física y tecnología'], credits: 6 },
  { code: 'Simulación de sistemas complejos',     sem: 6, col: 3, type: 'specialty', name: 'Simulación de sistemas complejos',     prereqs: ['Probabilidad y estadística', 'Optimización'], credits: 6 },
  { code: 'Taller de innovación y emprendimiento',sem: 6, col: 4, type: 'specialty', name: 'Taller de innovación y emprendimiento',prereqs: ['Ingeniería de marketing', 'Ingeniería de procesos y diseño'], credits: 3 },
  { code: 'Taller de neg. y liderazgo',           sem: 6, col: 5, type: 'specialty', name: 'Taller de neg. y liderazgo',           prereqs: ['Ingeniería de marketing', 'Ética y R.S. en ingeniería'], credits: 3 },
  { code: 'Simulación de proc. industriales',     sem: 6, col: 6, type: 'specialty', name: 'Simulación de proc. industriales',     prereqs: ['Métodos numéricos', 'Ingeniería de procesos y diseño'], credits: 3 },
  { code: 'Inglés 5',                             sem: 6, col: 7, type: 'common',    name: 'Inglés 5',                             prereqs: ['Inglés 4'], credits: 3 },

  // Semestre 7
  { code: 'Formulación y evaluación de proyectos',sem: 7, col: 1, type: 'specialty', name: 'Formulación y evaluación de proyectos',prereqs: ['Contabilidad y finanzas', 'Optimización'], credits: 6 },
  { code: 'Taller de gestión basada en la evid.', sem: 7, col: 2, type: 'specialty', name: 'Taller de gestión basada en la evid.', prereqs: ['Minería de datos (ING)', 'Simulación de sistemas complejos'], credits: 6 },
  { code: 'Logística, manufactura y serv.',       sem: 7, col: 3, type: 'specialty', name: 'Logística, manufactura y serv.',       prereqs: ['Optimización', 'Simulación de proc. industriales'], credits: 6 },
  { code: 'Desarrollo regional',                  sem: 7, col: 4, type: 'specialty', name: 'Desarrollo regional',                  prereqs: ['Economía industrial', 'Legislación en ing. y medio ambiente'], credits: 6 },
  { code: 'Gestión de personas',                  sem: 7, col: 5, type: 'specialty', name: 'Gestión de personas',                  prereqs: ['Taller de neg. y liderazgo', 'Legislación en ing. y medio ambiente'], credits: 6 },
  { code: 'Práctica profesional',                 sem: 7, col: 6, type: 'common',    name: 'Práctica profesional',                 prereqs: [], credits: 12 },

  // Semestre 8
  { code: 'Estrategia y control de gestión',      sem: 8, col: 1, type: 'specialty', name: 'Estrategia y control de gestión',      prereqs: ['Formulación y evaluación de proyectos', 'Taller de gestión basada en la evid.'], credits: 6 },
  { code: 'Globalización y negocios intern.',     sem: 8, col: 2, type: 'specialty', name: 'Globalización y negocios intern.',     prereqs: ['Formulación y evaluación de proyectos', 'Desarrollo regional'], credits: 6 },
  { code: 'Industrial inteligente',               sem: 8, col: 3, type: 'specialty', name: 'Industrial inteligente',               prereqs: ['Tecnología de inf. y automatización', 'Logística, manufactura y serv.'], credits: 6 },
  { code: 'Planes de negocios',                   sem: 8, col: 4, type: 'specialty', name: 'Planes de negocios',                   prereqs: ['Formulación y evaluación de proyectos', 'Taller de innovación y emprendimiento'], credits: 6 },
  { code: 'Electivo/Minor8-5',                    sem: 8, col: 5, type: 'specialty', name: 'Electivo / Minor',                     prereqs: [], credits: 6 },

  // Semestre 9
  { code: 'Taller de proyectos',                  sem: 9, col: 1, type: 'common',    name: 'Taller de proyectos',                  prereqs: ['Estrategia y control de gestión', 'Planes de negocios'], credits: 12 },
  { code: 'Electivo carrera',                     sem: 9, col: 2, type: 'specialty', name: 'Electivo carrera',                     prereqs: [], credits: 6 },
  { code: 'Electivo/Minor9-3',                    sem: 9, col: 3, type: 'specialty', name: 'Electivo / Minor',                     prereqs: [], credits: 6 },
  { code: 'Electivo/Minor9-4',                    sem: 9, col: 4, type: 'specialty', name: 'Electivo / Minor',                     prereqs: [], credits: 6 },

  // Semestre 10
  { code: 'Trabajo de título',                    sem: 10, col: 1, type: 'common',   name: 'Trabajo de título',                    prereqs: [], credits: 30 },
];

// 2) Estado interno
const selected = new Set();
const container = document.getElementById('malla-container');

// capturamos el botón “Limpiar filtros”
const clearBtn = document.getElementById('clear-btn');
clearBtn.addEventListener('click', () => {
  localStorage.removeItem('misRamosUOH');
  // 1) limpiamos el set de completados
  selected.clear();

  // 2) restauramos cada curso a su estado inicial
  cursos.forEach(c => {
    const el = document.querySelector(`.course[data-code="${c.code}"]`);
    el.classList.remove('completed', 'common', 'specialty', 'locked');
    if (c.prereqs.length > 0) {
      el.classList.add('locked');
    } else {
      el.classList.add(c.type);
    }
  });

  // 3) y actualizamos la barra de progreso
  updateProgress();
});

// ——————————————
// 3) Capturamos elementos de la barra de progreso
// ——————————————
const progressBar  = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const TOTAL_CREDITS = 312;  // total de créditos SCT de la malla

function updateProgress() {
  let sum = 0;
  selected.forEach(code => {
    const curso = cursos.find(c => c.code === code);
    if (curso) sum += curso.credits || 0;
  });
  const pct = Math.min(100, Math.round((sum / TOTAL_CREDITS) * 100));
  progressBar.style.width = `${pct}%`;
  progressText.textContent = `${sum} / ${TOTAL_CREDITS} créditos`;
}

// 4) Cabeceras de semestre (fila 1)
for (let sem = 1; sem <= 10; sem++) {
  const lbl = document.createElement('div');
  lbl.classList.add('semester-label');
  lbl.textContent = `Sem ${sem}`;
  lbl.style.gridColumnStart = sem;
  container.appendChild(lbl);
}

// 5) Función para desbloquear cursos
function unlockCourses() {
  cursos.forEach(c => {
    const el = document.querySelector(`.course[data-code="${c.code}"]`);
    if (
      c.prereqs.length > 0 &&
      c.prereqs.every(pre => selected.has(pre))
    ) {
      el.classList.remove('locked');
      el.classList.add(c.type);
    }
  });
}

// 6) Renderiza todos los cursos
cursos.forEach(c => {
  const d = document.createElement('div');
  d.classList.add('course');
  d.innerHTML = `
    <div class="course-name">${c.name}</div>
    <div class="course-credits">${c.credits}</div>
  `;
  d.dataset.code   = c.code;
  d.dataset.nombre = c.name;
  d.dataset.sem    = c.sem;

  d.style.gridColumnStart = c.sem;
  d.style.gridRowStart    = c.col + 1;

  if (c.prereqs.length > 0) {
    d.classList.add('locked');
  } else {
    d.classList.add(c.type);
  }

  container.appendChild(d);
});

// 7) Click → marcar/desmarcar + lock/unlock hijos + progreso
container.addEventListener('click', e => {
  const courseEl = e.target.closest('.course');
  if (!courseEl || courseEl.classList.contains('locked')) return;

  const code = courseEl.dataset.code;
  const done = courseEl.classList.toggle('completed');

  if (done) {
    selected.add(code);
  } else {
    selected.delete(code);
    // re-lock dependientes
    cursos.forEach(c => {
      if (c.prereqs.includes(code)) {
        const child = document.querySelector(`.course[data-code="${c.code}"]`);
        child.classList.remove('completed', c.type);
        child.classList.add('locked');
        selected.delete(c.code);
      }
    });
  }

  unlockCourses();
  updateProgress();
  localStorage.setItem('misRamosUOH', JSON.stringify(Array.from(selected)));
});

// 8) (Opcional) Abre modal con detalles si lo tienes implementado...
//    Aquí iría tu lógica de modal si la usas.
// 9) Cargar estado guardado al iniciar
const guardados = JSON.parse(localStorage.getItem('misRamosUOH')) || [];
guardados.forEach(code => {
  const el = document.querySelector(`.course[data-code="${code}"]`);
  if (el && !el.classList.contains('locked')) {
    el.click(); // Simula el clic para activar toda tu lógica de progreso y desbloqueo
  }
});
