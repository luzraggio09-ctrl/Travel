/* ==========================================================================
   DATOS FICTICIOS REALISTAS (PRECIOS EN SOLES - PERÚ)
   ========================================================================== */
const studentPackages = [
  { id: 'est-1', title: 'Escapada a Lunahuaná', region: 'Costa', days: 2, price: 240, includes: 'Bus ida/vuelta, camping y canotaje básico', desc: 'Ideal para fin de semana universitario con aventura cerca de Lima.' },
  { id: 'est-2', title: 'Paracas y Huacachina Full', region: 'Costa', days: 2, price: 320, includes: 'Islas Ballestas, tubulares, sandboard y hostal', desc: 'Ruta rápida de costa con actividades grupales incluidas.' },
  { id: 'est-3', title: 'Huaraz y Laguna 69', region: 'Sierra', days: 3, price: 450, includes: 'Bus nocturno, 2 noches hostal y guiado trekking', desc: 'Aventura de alta montaña a tarifa reducida para grupos.' },
  { id: 'est-4', title: 'Cusco Mochilero Express', region: 'Sierra', days: 4, price: 780, includes: 'Hostal compartido, Valle Sagrado y entrada Machu Picchu', desc: 'Paquete económico optimizado con tren local y guiado.' },
  { id: 'est-5', title: 'Tarapoto y Laguna Azul', region: 'Selva', days: 3, price: 560, includes: 'Traslados, alojamiento céntrico y tour Catarata Ahuashiyacu', desc: 'Naturaleza amazónica accesible con desayunos incluidos.' }
];

const familyLodgings = [
  { id: 'fam-l1', name: 'Bungalows El Sol de Paracas', location: 'Paracas', capacity: 6, service: 'Piscina', priceNight: 340, desc: 'Bungalows frente a piscina con zona segura para niños.' },
  { id: 'fam-l2', name: 'Casa Campo Valle Sagrado', location: 'Valle Sagrado', capacity: 5, service: 'Cocina', priceNight: 290, desc: 'Cabaña amplia con cocina equipada y jardín cerrado.' },
  { id: 'fam-l3', name: 'EcoLodge Bosque Oxapampa', location: 'Oxapampa', capacity: 4, service: 'Juegos', priceNight: 260, desc: 'Cabaña familiar con granja interactiva y juegos de madera.' },
  { id: 'fam-l4', name: 'Suites Familiares Urubamba', location: 'Valle Sagrado', capacity: 6, service: 'Piscina', priceNight: 410, desc: 'Habitaciones conectadas, piscina temperada y cunas disponibles.' }
];

const familyActivities = [
  { id: 'act-1', title: 'Paseo en bote a Islas Ballestas', ageGroup: '0-5', duration: '2 horas', note: 'Avistamiento tranquilo de lobos marinos desde embarcación.' },
  { id: 'act-2', title: 'Taller de cerámica y telares', ageGroup: '6-12', duration: '2.5 horas', note: 'Actividad didáctica donde los niños crean su propio recuerdo.' },
  { id: 'act-3', title: 'Visita a granja lechera y apicultura', ageGroup: '0-5', duration: '1.5 horas', note: 'Contacto seguro con animales de granja en Oxapampa.' },
  { id: 'act-4', title: 'Canopy familiar y puente tibetano', ageGroup: '13+', duration: '3 horas', note: 'Circuito de aventura supervisado para adolescentes.' },
  { id: 'act-5', title: 'Recorrido en tren panorámico', ageGroup: '6-12', duration: '3 horas', note: 'Viaje cómodo por el Valle Sagrado sin caminatas exigentes.' }
];

const indieDestinations = [
  { id: 'via-1', title: 'Cañón del Colca y Mirador', interest: 'Naturaleza', costEst: 380, days: 2, detail: 'Observación de cóndores y aguas termales en Chivay.' },
  { id: 'via-2', title: 'Ruta Gastronómica Arequipa', interest: 'Gastronomía', costEst: 290, days: 2, detail: 'Picanterías tradicionales, mercado San Camilo y queso helado.' },
  { id: 'via-3', title: 'Complejo Arqueológico Kuélap', interest: 'Cultura', costEst: 520, days: 3, detail: 'Teleférico, fortaleza Chachapoyas y museos locales.' },
  { id: 'via-4', title: 'Trekking Cordillera Huayhuash', interest: 'Aventura', costEst: 650, days: 3, detail: 'Campamento base, pasos de altura y lagunas glaciares.' }
];

/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */
const state = {
  compareList: [],
  favorites: [],
  itinerary: [
    { id: 'init-1', day: 'Día 1', title: 'Check-in y paseo tranquilo por la plaza' }
  ],
  route: [],
  expenses: [],
  lastAiSuggestion: { est: null, fam: null, via: null }
};

/* ==========================================================================
   UTILIDADES UI (Visibilidad del estado / Confirmaciones)
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ==========================================================================
   NAVEGACIÓN SPA ENTRE SEGMENTOS
   ========================================================================== */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.remove('active');
      b.removeAttribute('aria-current');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-current', 'page');

    const targetId = btn.dataset.target;
    document.querySelectorAll('.segment-view').forEach(view => {
      view.classList.toggle('active', view.id === targetId);
    });
  });
});

/* ==========================================================================
   SEGMENTO 1: ESTUDIANTES UNIVERSITARIOS
   ========================================================================== */
function renderStudentCards() {
  const query = document.getElementById('est-busqueda').value.toLowerCase().trim();
  const maxBudget = Number(document.getElementById('est-presupuesto').value) || 9999;
  const region = document.getElementById('est-ubicacion').value;
  const maxDays = Number(document.getElementById('est-duracion').value);

  const filtered = studentPackages.filter(pkg => {
    const matchText = pkg.title.toLowerCase().includes(query) || pkg.desc.toLowerCase().includes(query);
    const matchPrice = pkg.price <= maxBudget;
    const matchRegion = region === 'todos' || pkg.region === region;
    const matchDays = pkg.days <= maxDays;
    return matchText && matchPrice && matchRegion && matchDays;
  });

  document.getElementById('est-count').textContent = filtered.length;
  const grid = document.getElementById('est-cards-grid');

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-msg">No hay paquetes que coincidan con tus filtros. Intenta ampliar tu presupuesto.</p>';
    return;
  }

  grid.innerHTML = filtered.map(pkg => {
    const isFav = state.favorites.some(f => f.id === pkg.id);
    const isComp = state.compareList.some(c => c.id === pkg.id);
    return `
      <article class="card">
        <div class="card-visual">
          <span class="card-tag">${pkg.region} · ${pkg.days} días</span>
          <strong>${pkg.title}</strong>
        </div>
        <div class="card-body">
          <h3 class="card-title">${pkg.title}</h3>
          <p class="card-price">S/ ${pkg.price}</p>
          <p class="card-meta">${pkg.desc}</p>
          <details class="card-details">
            <summary>Ver qué incluye</summary>
            <p>${pkg.includes}</p>
          </details>
        </div>
        <div class="card-footer">
          <button type="button" class="btn btn-sm ${isFav ? 'btn-accent' : 'btn-secondary'}" onclick="toggleFavorite('${pkg.id}')">
            ${isFav ? '★ Guardado' : '☆ Favorito'}
          </button>
          <button type="button" class="btn btn-sm ${isComp ? 'btn-primary' : 'btn-secondary'}" onclick="toggleCompare('${pkg.id}')">
            ${isComp ? '✓ En comparador' : '+ Comparar'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function toggleFavorite(id) {
  const pkg = studentPackages.find(p => p.id === id);
  const idx = state.favorites.findIndex(f => f.id === id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(`Eliminado de favoritos: ${pkg.title}`);
  } else {
    state.favorites.push(pkg);
    showToast(`Guardado en favoritos: ${pkg.title}`);
  }
  renderStudentCards();
  renderFavorites();
}

function renderFavorites() {
  document.getElementById('fav-count').textContent = state.favorites.length;
  const list = document.getElementById('fav-list');
  if (state.favorites.length === 0) {
    list.innerHTML = '<li class="empty-msg">Aún no has guardado destinos en favoritos.</li>';
    return;
  }
  list.innerHTML = state.favorites.map(f => `
    <li class="list-item">
      <span><strong>${f.title}</strong> — S/ ${f.price} (${f.days}d)</span>
      <button type="button" class="btn btn-sm btn-text" onclick="toggleFavorite('${f.id}')">Quitar</button>
    </li>
  `).join('');
}

function toggleCompare(id) {
  const pkg = studentPackages.find(p => p.id === id);
  const idx = state.compareList.findIndex(c => c.id === id);
  if (idx >= 0) {
    state.compareList.splice(idx, 1);
    showToast(`Quitado del comparador: ${pkg.title}`);
  } else {
    if (state.compareList.length >= 3) {
      showToast('Máximo 3 paquetes para comparar a la vez.');
      return;
    }
    state.compareList.push(pkg);
    showToast(`Agregado al comparador: ${pkg.title}`);
  }
  renderStudentCards();
  renderCompareTable();
}

function renderCompareTable() {
  document.getElementById('comp-count').textContent = state.compareList.length;
  const container = document.getElementById('comp-container');
  if (state.compareList.length === 0) {
    container.innerHTML = '<p class="empty-msg">Selecciona "Comparar" en hasta 3 paquetes para ver sus diferencias.</p>';
    return;
  }
  container.innerHTML = `
    <table class="comp-table">
      <thead>
        <tr>
          <th>Criterio</th>
          ${state.compareList.map(c => `<th>${c.title}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Precio</strong></td>
          ${state.compareList.map(c => `<td>S/ ${c.price}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Duración</strong></td>
          ${state.compareList.map(c => `<td>${c.days} días</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Región</strong></td>
          ${state.compareList.map(c => `<td>${c.region}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Incluye</strong></td>
          ${state.compareList.map(c => `<td>${c.includes}</td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;
}

// IA Estudiantes
document.getElementById('btn-ai-est').addEventListener('click', () => {
  const budget = Number(document.getElementById('ai-est-budget').value);
  const resultBox = document.getElementById('ai-est-result');
  if (budget < 100) {
    showToast('Ingresa un presupuesto válido mayor a S/ 100.');
    return;
  }
  const candidates = studentPackages.filter(p => p.price <= budget).sort((a, b) => b.price - a.price);
  const best = candidates[0] || studentPackages[0];
  state.lastAiSuggestion.est = best;

  const reason = candidates.length > 0
    ? `Se eligió "${best.title}" (S/ ${best.price}) porque maximiza tus ${best.days} días de viaje sin superar tu tope de S/ ${budget}.`
    : `Ningún paquete cuesta menos de S/ ${budget}, por lo que se sugiere la opción más económica disponible: "${best.title}" (S/ ${best.price}).`;

  resultBox.classList.remove('hidden');
  resultBox.innerHTML = `
    <strong>Recomendación IA: ${best.title} — S/ ${best.price}</strong>
    <div class="ai-explanation"><strong>¿Por qué esta recomendación?</strong> ${reason}</div>
    <div class="ai-actions">
      <button type="button" class="btn btn-sm btn-primary" onclick="acceptAiStudent()">Aceptar y guardar en favoritos</button>
      <button type="button" class="btn btn-sm btn-secondary" onclick="modifyAiStudent()">Modificar presupuesto</button>
      <button type="button" class="btn btn-sm btn-text" onclick="dismissAi('ai-est-result')">Rechazar</button>
    </div>
  `;
});

function acceptAiStudent() {
  const pkg = state.lastAiSuggestion.est;
  if (pkg && !state.favorites.some(f => f.id === pkg.id)) {
    state.favorites.push(pkg);
    renderStudentCards();
    renderFavorites();
    showToast(`Sugerencia IA aceptada: ${pkg.title} añadido a favoritos.`);
  } else {
    showToast('Este paquete ya está en tus favoritos.');
  }
}

function modifyAiStudent() {
  const input = document.getElementById('ai-est-budget');
  input.focus();
  input.select();
}

// Eventos filtros estudiantes
['est-busqueda', 'est-presupuesto', 'est-ubicacion', 'est-duracion'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderStudentCards);
});

document.getElementById('btn-reset-est').addEventListener('click', () => {
  document.getElementById('form-filtros-est').reset();
  document.getElementById('est-presupuesto').value = 800;
  renderStudentCards();
});

document.getElementById('btn-clear-comp').addEventListener('click', () => {
  state.compareList = [];
  renderStudentCards();
  renderCompareTable();
  showToast('Comparador vaciado.');
});

/* ==========================================================================
   SEGMENTO 2: FAMILIAS CON NIÑOS
   ========================================================================== */
function renderFamilyContent() {
  const minCap = Number(document.getElementById('fam-capacidad').value);
  const service = document.getElementById('fam-servicio').value;
  const location = document.getElementById('fam-ubicacion').value;
  const ageGroup = document.getElementById('fam-edad').value;

  const lodgings = familyLodgings.filter(l => {
    return l.capacity >= minCap &&
      (service === 'todos' || l.service === service) &&
      (location === 'todos' || l.location === location);
  });

  const lodgingGrid = document.getElementById('fam-lodging-grid');
  lodgingGrid.innerHTML = lodgings.length ? lodgings.map(l => `
    <article class="card">
      <div class="card-visual">
        <span class="card-tag">${l.location} · Máx ${l.capacity} pers.</span>
        <strong>${l.name}</strong>
      </div>
      <div class="card-body">
        <h3 class="card-title">${l.name}</h3>
        <p class="card-price">S/ ${l.priceNight} / noche</p>
        <p class="card-meta">Servicio destacado: <strong>${l.service}</strong></p>
        <p class="card-meta">${l.desc}</p>
      </div>
      <div class="card-footer">
        <button type="button" class="btn btn-sm btn-primary" onclick="addItineraryItem('Día 1', 'Estadía en ${l.name}')">
          + Reservar en itinerario
        </button>
      </div>
    </article>
  `).join('') : '<p class="empty-msg">No hay alojamientos con esa combinación de filtros.</p>';

  const activities = familyActivities.filter(a => ageGroup === 'todos' || a.ageGroup === ageGroup);
  const actList = document.getElementById('fam-activities-list');
  actList.innerHTML = activities.map(a => `
    <div class="mini-card">
      <div>
        <strong>${a.title}</strong> <span class="badge-pill">Edad: ${a.ageGroup}</span>
        <p class="card-meta">${a.note} (${a.duration})</p>
      </div>
      <button type="button" class="btn btn-sm btn-secondary" onclick="addItineraryItem('Día 2', '${a.title}')">
        + Añadir
      </button>
    </div>
  `).join('');
}

function addItineraryItem(day, title) {
  state.itinerary.push({ id: 'it-' + Date.now(), day, title });
  renderItinerary();
  showToast(`Añadido al itinerario (${day}): ${title}`);
}

function removeItineraryItem(id) {
  state.itinerary = state.itinerary.filter(item => item.id !== id);
  renderItinerary();
  showToast('Actividad eliminada del itinerario.');
}

function editItineraryItem(id) {
  const item = state.itinerary.find(i => i.id === id);
  if (!item) return;
  const newTitle = prompt('Editar nombre de la actividad:', item.title);
  if (newTitle && newTitle.trim()) {
    item.title = newTitle.trim();
    renderItinerary();
    showToast('Itinerario actualizado.');
  }
}

function renderItinerary() {
  document.getElementById('itin-count').textContent = `${state.itinerary.length} actividades`;
  const list = document.getElementById('fam-itinerary-list');
  if (state.itinerary.length === 0) {
    list.innerHTML = '<li class="empty-msg">Agrega actividades del catálogo o de la IA a tu itinerario.</li>';
    return;
  }
  list.innerHTML = state.itinerary.map(item => `
    <li class="list-item">
      <span><strong>[${item.day}]</strong> ${item.title}</span>
      <div>
        <button type="button" class="btn btn-sm btn-secondary" onclick="editItineraryItem('${item.id}')">Editar</button>
        <button type="button" class="btn btn-sm btn-text" onclick="removeItineraryItem('${item.id}')">Quitar</button>
      </div>
    </li>
  `).join('');
}

document.getElementById('form-add-itin').addEventListener('submit', e => {
  e.preventDefault();
  const titleInput = document.getElementById('custom-itin-title');
  const day = document.getElementById('custom-itin-day').value;
  if (titleInput.value.trim()) {
    addItineraryItem(day, titleInput.value.trim());
    titleInput.value = '';
  }
});

// IA Familias
document.getElementById('btn-ai-fam').addEventListener('click', () => {
  const age = document.getElementById('ai-fam-age').value;
  const match = familyActivities.find(a => a.ageGroup === age) || familyActivities[0];
  state.lastAiSuggestion.fam = match;

  const resultBox = document.getElementById('ai-fam-result');
  resultBox.classList.remove('hidden');
  resultBox.innerHTML = `
    <strong>Actividad IA Sugerida: ${match.title}</strong>
    <div class="ai-explanation">
      <strong>¿Por qué esta recomendación?</strong> Seleccionada para niños de ${age} años por su duración controlada (${match.duration}) y enfoque seguro: ${match.note}
    </div>
    <div class="ai-actions">
      <button type="button" class="btn btn-sm btn-primary" onclick="acceptAiFamily()">Aceptar y añadir al itinerario</button>
      <button type="button" class="btn btn-sm btn-secondary" onclick="modifyAiFamily()">Aceptar y editar texto</button>
      <button type="button" class="btn btn-sm btn-text" onclick="dismissAi('ai-fam-result')">Rechazar</button>
    </div>
  `;
});

function acceptAiFamily() {
  const act = state.lastAiSuggestion.fam;
  if (act) addItineraryItem('Día 2', `${act.title} (Sugerido IA)`);
}

function modifyAiFamily() {
  const act = state.lastAiSuggestion.fam;
  if (!act) return;
  const custom = prompt('Personaliza la actividad antes de añadirla:', act.title);
  if (custom && custom.trim()) {
    addItineraryItem('Día 2', custom.trim());
  }
}

['fam-capacidad', 'fam-servicio', 'fam-ubicacion', 'fam-edad'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderFamilyContent);
});

/* ==========================================================================
   SEGMENTO 3: VIAJEROS INDEPENDIENTES
   ========================================================================== */
let selectedInterest = 'todos';

document.querySelectorAll('.pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedInterest = btn.dataset.interest;
    renderIndieDestinations();
  });
});

function renderIndieDestinations() {
  const grid = document.getElementById('via-cards-grid');
  const filtered = indieDestinations.filter(d => selectedInterest === 'todos' || d.interest === selectedInterest);

  grid.innerHTML = filtered.map(d => `
    <article class="card">
      <div class="card-visual">
        <span class="card-tag">${d.interest} · ${d.days} días</span>
        <strong>${d.title}</strong>
      </div>
      <div class="card-body">
        <h3 class="card-title">${d.title}</h3>
        <p class="card-price">Gasto est. S/ ${d.costEst}</p>
        <p class="card-meta">${d.detail}</p>
      </div>
      <div class="card-footer">
        <button type="button" class="btn btn-sm btn-primary" onclick="addRouteStop('${d.title}', ${d.days})">
          + Añadir a mi ruta
        </button>
      </div>
    </article>
  `).join('');
}

function addRouteStop(title, days) {
  state.route.push({ id: 'rt-' + Date.now(), title, days });
  renderRoute();
  showToast(`Parada añadida a tu ruta: ${title}`);
}

function removeRouteStop(id) {
  state.route = state.route.filter(r => r.id !== id);
  renderRoute();
  showToast('Parada eliminada de la ruta.');
}

function editRouteStop(id) {
  const stop = state.route.find(r => r.id === id);
  if (!stop) return;
  const updated = prompt('Modificar parada o notas de ruta:', stop.title);
  if (updated && updated.trim()) {
    stop.title = updated.trim();
    renderRoute();
    showToast('Ruta modificada.');
  }
}

function renderRoute() {
  const list = document.getElementById('via-route-list');
  if (state.route.length === 0) {
    list.innerHTML = '<li class="empty-msg">Añade destinos o acepta una ruta generada por la IA.</li>';
    return;
  }
  list.innerHTML = state.route.map((stop, index) => `
    <li class="list-item">
      <span><strong>Parada ${index + 1}:</strong> ${stop.title} (${stop.days}d)</span>
      <div>
        <button type="button" class="btn btn-sm btn-secondary" onclick="editRouteStop('${stop.id}')">Editar</button>
        <button type="button" class="btn btn-sm btn-text" onclick="removeRouteStop('${stop.id}')">Quitar</button>
      </div>
    </li>
  `).join('');
}

document.getElementById('btn-clear-route').addEventListener('click', () => {
  state.route = [];
  renderRoute();
  showToast('Ruta reiniciada.');
});

// IA Viajeros Independientes
document.getElementById('btn-ai-via').addEventListener('click', () => {
  const interest = document.getElementById('ai-via-interest').value;
  const days = Number(document.getElementById('ai-via-days').value);
  const primary = indieDestinations.find(d => d.interest === interest) || indieDestinations[0];
  const secondary = indieDestinations.find(d => d.id !== primary.id);

  const generatedStops = days === 2
    ? [{ title: `${primary.title} (Ruta intensiva)`, days: 2 }]
    : [
        { title: primary.title, days: 2 },
        { title: `${secondary.title} (Extensión)`, days: 1 }
      ];

  state.lastAiSuggestion.via = generatedStops;

  const resultBox = document.getElementById('ai-via-result');
  resultBox.classList.remove('hidden');
  resultBox.innerHTML = `
    <strong>Ruta IA Propuesta (${days} días · Enfoque ${interest})</strong>
    <p class="card-meta">Paradas: ${generatedStops.map(s => s.title).join(' → ')}</p>
    <div class="ai-explanation">
      <strong>¿Por qué esta recomendación?</strong> Se priorizó "${primary.title}" por coincidir con tu interés en ${interest}, ajustando los tiempos de traslado a un itinerario realista de ${days} días.
    </div>
    <div class="ai-actions">
      <button type="button" class="btn btn-sm btn-primary" onclick="acceptAiRoute()">Aceptar ruta completa</button>
      <button type="button" class="btn btn-sm btn-text" onclick="dismissAi('ai-via-result')">Rechazar</button>
    </div>
  `;
});

function acceptAiRoute() {
  const stops = state.lastAiSuggestion.via;
  if (!stops) return;
  stops.forEach(s => addRouteStop(s.title, s.days));
  showToast('Ruta IA aplicada. Puedes editar o reordenar cada parada.');
}

// Control de Presupuesto y Gastos
function updateBudgetUI() {
  const totalBudget = Number(document.getElementById('via-total-budget').value) || 0;
  const totalSpent = state.expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = totalBudget - totalSpent;

  document.getElementById('stat-spent').textContent = `S/ ${totalSpent.toFixed(2)}`;
  document.getElementById('stat-remaining').textContent = `S/ ${remaining.toFixed(2)}`;

  const alertBox = document.getElementById('budget-alert');
  alertBox.classList.toggle('hidden', remaining >= 0);

  const list = document.getElementById('via-expense-list');
  if (state.expenses.length === 0) {
    list.innerHTML = '<li class="empty-msg">No hay gastos registrados aún.</li>';
    return;
  }
  list.innerHTML = state.expenses.map(exp => `
    <li class="list-item">
      <span><strong>${exp.desc}</strong> (${exp.category}) — S/ ${exp.amount.toFixed(2)}</span>
      <button type="button" class="btn btn-sm btn-text" onclick="removeExpense('${exp.id}')">Eliminar</button>
    </li>
  `).join('');
}

document.getElementById('form-add-expense').addEventListener('submit', e => {
  e.preventDefault();
  const desc = document.getElementById('exp-desc').value.trim();
  const amount = Number(document.getElementById('exp-amount').value);
  const category = document.getElementById('exp-cat').value;

  if (!desc || amount <= 0) {
    showToast('Ingresa un concepto y monto válido.');
    return;
  }

  state.expenses.push({ id: 'exp-' + Date.now(), desc, amount, category });
  document.getElementById('form-add-expense').reset();
  updateBudgetUI();
  showToast(`Gasto registrado: S/ ${amount.toFixed(2)}`);
});

function removeExpense(id) {
  state.expenses = state.expenses.filter(e => e.id !== id);
  updateBudgetUI();
  showToast('Gasto eliminado.');
}

document.getElementById('via-total-budget').addEventListener('input', updateBudgetUI);

function dismissAi(containerId) {
  document.getElementById(containerId).classList.add('hidden');
  showToast('Sugerencia de IA descartada.');
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
renderStudentCards();
renderFavorites();
renderCompareTable();
renderFamilyContent();
renderItinerary();
renderIndieDestinations();
renderRoute();
updateBudgetUI();
