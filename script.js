// =====================================================
// 1. INFORMACIÓN DE LOS TEMAS
// =====================================================

const topics = [

{
id: 'reglamento',
title: 'Reglamento vial',
icon: 'bi-journal-text',
summary: 'Reglas básicas que ayudan a convivir de forma segura en la vía pública.',
intro: 'El reglamento de tránsito establece obligaciones para conductores, ciclistas y peatones. Respetarlo ayuda a proteger la vida y evitar conflictos en las calles.',
sections: [

['Reglas esenciales', [
'Respeta los señalamientos y los límites de velocidad indicados.',
'Detente ante una señal de ALTO y avanza solo cuando sea seguro.',
'Cede el paso a peatones en los cruces y respeta las indicaciones de la autoridad.',
'No conduzcas usando el celular ni bajo los efectos del alcohol.',
'Utiliza cinturón de seguridad y casco cuando corresponda.'
]],

['En Villa Victoria', [
'Reduce la velocidad al entrar a localidades y al acercarte a escuelas, mercados o zonas concurridas.',
'En caminos rurales, mantén distancia y considera la presencia de peatones, animales y vehículos lentos.'
]]

],
note: 'Las obligaciones y sanciones exactas dependen de la normativa vigente. Consulta el Bando Municipal y el Reglamento de Tránsito del Estado de México.'
},

{
id: 'cruces',
title: 'Cruces peligrosos',
icon: 'bi-sign-intersection',
summary: 'Cómo identificar cruces de riesgo y atravesar calles con mayor seguridad.',
intro: 'Un cruce puede ser riesgoso cuando hay poca visibilidad, velocidad elevada, falta de señalización o mucho movimiento de personas y vehículos.',
sections: [

['Señales de alerta', [
'Vehículos estacionados que impiden ver a peatones o automóviles.',
'Curvas, pendientes o intersecciones con visibilidad limitada.',
'Ausencia de iluminación, banquetas o pasos peatonales.',
'Entradas a escuelas, mercados, paradas de transporte y zonas muy transitadas.'
]],

['Antes de cruzar', [
'Usa el cruce peatonal cuando exista.',
'Detente en la orilla, mira a ambos lados y escucha el tránsito.',
'Asegúrate de que los vehículos se hayan detenido; no des por hecho que te han visto.',
'Cruza caminando, sin mirar el celular y sin salir de entre vehículos estacionados.'
]]

],
note: 'Esta sección ofrece recomendaciones generales; no es un inventario oficial de cruces peligrosos de Villa Victoria. Para reportar un punto de riesgo, comunícate con las autoridades municipales.'
},

{
id: 'multas',
title: 'Conoce las multas',
icon: 'bi-receipt',
summary: 'Por qué existen las infracciones y dónde verificar información oficial.',
intro: 'Las infracciones buscan hacer cumplir las normas de tránsito y reducir conductas que ponen en riesgo a otras personas. El monto aplicable puede variar según la falta y la disposición vigente.',
sections: [

['Conductas que pueden generar sanciones', [
'No respetar señales, semáforos o indicaciones de tránsito.',
'Estacionarse en lugares prohibidos o bloquear banquetas y cruces.',
'Rebasar límites de velocidad o realizar maniobras peligrosas.',
'Conducir sin cumplir los requisitos legales o las medidas de seguridad correspondientes.'
]],

['Antes de pagar o reclamar', [
'Verifica la infracción en los portales oficiales del Estado de México.',
'Revisa fecha, lugar, motivo y datos del vehículo.',
'No entregues dinero a personas no autorizadas ni compartas datos bancarios en páginas dudosas.'
]]

],
note: 'No se incluyen cantidades de multas para evitar publicar tarifas desactualizadas. Consulta el portal oficial de infracciones y la normativa vigente.'
},

{
id: 'senales',
title: 'Señalamientos importantes',
icon: 'bi-signpost-2',
summary: 'Reconoce las señales preventivas, restrictivas e informativas.',
intro: 'Los señalamientos organizan la circulación y comunican riesgos, prohibiciones o información útil para todas las personas que utilizan la vía.',
sections: [

['Tipos de señales', [
'Preventivas: advierten de una curva, cruce, zona escolar u otro riesgo próximo.',
'Restrictivas: indican obligaciones o prohibiciones, como ALTO, límite de velocidad o no estacionarse.',
'Informativas: orientan sobre destinos, servicios, rutas y lugares.'
]],

['Recuerda', [
'Observa las señales con anticipación.',
'Respeta las señales temporales colocadas por obras o emergencias.',
'No tapes, muevas ni dañes señalamientos.',
'Aunque no veas una señal, conduce con prudencia y atención.'
]]

],
note: 'Los colores y diseños pueden variar según el tipo de señal. Aprende a reconocerlos y sigue siempre las indicaciones colocadas en la vía.'
},

{
id: 'estadisticas',
title: 'Estadísticas de accidentes viales',
icon: 'bi-bar-chart-line',
summary: 'Comprende los datos disponibles y por qué debemos prevenir los siniestros.',
intro: 'Las estadísticas ayudan a entender la importancia de la prevención. Es fundamental distinguir los datos estatales de los datos específicos del municipio.',
sections: [

['Dato de referencia estatal', [
'La Secretaría de Seguridad del Estado de México reporta en su portal informativo que durante 2023 se registraron 389 mil percances viales en la entidad.',
'El mismo portal señala que cada año alrededor de 4,500 personas pierden la vida y 90,000 resultan heridas en percances viales.'
]],

['Cómo interpretar el dato', [
'Estas cifras corresponden al Estado de México, no exclusivamente a Villa Victoria.',
'Para publicar cifras municipales se debe consultar una fuente oficial que indique claramente el municipio, el periodo y la metodología.',
'Detrás de cada cifra hay personas, familias y comunidades afectadas.'
]]

],
note: 'Fuente: portal de consulta de infracciones de la Secretaría de Seguridad del Estado de México. Los datos pueden actualizarse; revisa la fuente oficial antes de utilizar estas cifras en un informe.'
},

{
id: 'prevencion',
title: 'Cómo prevenir un accidente',
icon: 'bi-shield-check',
summary: 'Acciones sencillas para peatones, pasajeros, ciclistas y conductores.',
intro: 'La prevención depende de la atención, la paciencia y el respeto mutuo. Cada persona puede contribuir a que los viajes sean más seguros.',
sections: [

['Si caminas', [
'Usa banquetas y cruces visibles.',
'Haz contacto visual con los conductores cuando sea posible.',
'Evita salir detrás de un vehículo sin comprobar que el camino esté libre.'
]],

['Si conduces o viajas', [
'Usa el cinturón de seguridad y coloca a menores en un sistema de retención apropiado.',
'Respeta los límites de velocidad y deja distancia con el vehículo de adelante.',
'No uses el celular, no conduzcas con sueño ni después de consumir alcohol.',
'En motocicleta, usa casco adecuado y abrochado.',
'Revisa luces, llantas y frenos, y cede el paso cuando corresponda.'
]],

['En la comunidad', [
'Solicita que se mantengan visibles las señales y libres las banquetas.',
'Reporta baches, señalización dañada o puntos de riesgo a la autoridad competente.',
'Respeta a quienes caminan, usan bicicleta o tienen movilidad reducida.'
]]

],
note: 'Si ocurre una emergencia, busca un lugar seguro y llama al servicio de emergencias correspondiente.'
}

];


// =====================================================
// 2. VARIABLES GENERALES
// =====================================================

const views = [
'welcome',
'home',
'topics',
'detail',
'about',
'quiz',
'account'
];

let currentPage = 'welcome';

let selectedTopic = null;

let accountMode = 'login';

const $ = (id) => document.getElementById(id);


// =====================================================
// 3. CONTROL DE ACCESO
// =====================================================

function showPage(page) {

const sesionActiva =
sessionStorage.getItem('cecytoVialSession');

const paginasPublicas = ['welcome', 'account'];

if (!sesionActiva && !paginasPublicas.includes(page)) {

setAccountMode('register');

page = 'account';

}

if (!views.includes(page)) {

page = 'home';

}

currentPage = page;

views.forEach(name => {

const el = $(name + 'View');

if (el) {

el.hidden = name !== page;

}

});

document.querySelectorAll('[data-page]').forEach(el => {

if (el.tagName === 'A') {

el.classList.toggle(
'active',
el.dataset.page === page
);

}

});

const nav = $('navbarContent');

if (
nav &&
nav.classList.contains('show') &&
window.bootstrap
) {

bootstrap.Collapse.getOrCreateInstance(nav).hide();

}

window.scrollTo({
top: 0,
behavior: 'smooth'
});

}


// =====================================================
// 4. TARJETAS DE LOS TEMAS
// =====================================================

function cardMarkup(t) {

return `

<div class="col-sm-6 col-lg-4">

<article
class="topic-card"
tabindex="0"
role="button"
data-topic="${t.id}"
aria-label="Leer ${t.title}">

<div class="topic-icon">

<i class="bi ${t.icon}"></i>

</div>

<h3>${t.title}</h3>

<p>${t.summary}</p>

<span class="read-more">

Leer información

<i class="bi bi-arrow-up-right"></i>

</span>

</article>

</div>

`;

}


function renderCards() {

if ($('topicCards')) {

$('topicCards').innerHTML =
topics.map(cardMarkup).join('');

}

if ($('allTopicCards')) {

$('allTopicCards').innerHTML =
topics.map(cardMarkup).join('');

}

}


// =====================================================
// 5. MOSTRAR INFORMACIÓN DE CADA TEMA
// =====================================================

function openTopic(id) {

const t = topics.find(topic => topic.id === id);

if (!t) return;

selectedTopic = t;

$('detailContent').innerHTML = `

<div class="detail-heading">

<div class="topic-icon">

<i class="bi ${t.icon}"></i>

</div>

<div>

<p class="eyebrow mb-1">Seguridad vial</p>

<h1>${t.title}</h1>

</div>

</div>

<p class="lead">${t.intro}</p>

${t.sections.map(section => `

<h2>${section[0]}</h2>

<ul>

${section[1].map(item => `<li>${item}</li>`).join('')}

</ul>

`).join('')}

<div class="notice mt-4">

<strong>

<i class="bi bi-info-circle me-2"></i>
Importante

</strong>

<br>

${t.note}

</div>

<div class="mt-4 d-flex flex-wrap gap-2">

<button class="btn btn-primary" data-page="topics">

Ver otros temas

</button>

<button
class="btn btn-outline-secondary"
onclick="window.print()">

Imprimir esta información

</button>

</div>

`;

showPage('detail');

}


// =====================================================
// 6. EVENTOS DE NAVEGACIÓN
// =====================================================

document.addEventListener('click', (event) => {

const pageTarget = event.target.closest('[data-page]');

if (pageTarget) {

event.preventDefault();

showPage(pageTarget.dataset.page);

return;

}

const topicTarget = event.target.closest('[data-topic]');

if (topicTarget) {

openTopic(topicTarget.dataset.topic);

}

});


document.addEventListener('keydown', (event) => {

const target = event.target.closest('[data-topic]');

if (
target &&
(event.key === 'Enter' || event.key === ' ')
) {

event.preventDefault();

openTopic(target.dataset.topic);

}

});


// =====================================================
// 7. BOTONES DE CUENTA
// =====================================================

$('accountButton').addEventListener('click', () => {

setAccountMode('login');

showPage('account');

});


$('welcomeLogin').addEventListener('click', () => {

setAccountMode('register');

showPage('account');

});


$('logoutButton').addEventListener('click', () => {

sessionStorage.removeItem('cecytoVialSession');

updateAccountUI();

showPage('welcome');

});


// =====================================================
// 8. REGISTRO E INICIO DE SESIÓN
// =====================================================

function setAccountMode(mode) {

accountMode = mode;

$('nameGroup').hidden = mode !== 'register';

$('userName').required = mode === 'register';

$('accountTitle').textContent =
mode === 'register'
? 'Crear cuenta'
: 'Iniciar sesión';

$('accountSubmit').textContent =
mode === 'register'
? 'Crear cuenta'
: 'Entrar';

$('loginTab').classList.toggle(
'active',
mode === 'login'
);

$('registerTab').classList.toggle(
'active',
mode === 'register'
);

$('accountMessage').innerHTML = '';

$('userPassword').autocomplete =
mode === 'register'
? 'new-password'
: 'current-password';

}


$('loginTab').addEventListener('click', () => {

setAccountMode('login');

});


$('registerTab').addEventListener('click', () => {

setAccountMode('register');

});


// =====================================================
// 9. ACTUALIZAR ESTADO DE LA CUENTA
// =====================================================

function updateAccountUI() {

const logged = Boolean(
sessionStorage.getItem('cecytoVialSession')
);

$('accountButton').hidden = logged;

$('logoutButton').hidden = !logged;

}


// =====================================================
// 10. REGISTRO E INICIO DE SESIÓN
// =====================================================

$('accountForm').addEventListener('submit', (event) => {

event.preventDefault();

const name = $('userName').value.trim();

const email = $('userEmail').value.trim().toLowerCase();

const password = $('userPassword').value;

const users = JSON.parse(
localStorage.getItem('cecytoVialUsers') || '{}'
);

const message = $('accountMessage');


// CREAR CUENTA

if (accountMode === 'register') {

if (!name) {

message.innerHTML = `
<div class="alert alert-warning">
Escribe tu nombre para crear la cuenta.
</div>`;

return;

}

if (users[email]) {

message.innerHTML = `
<div class="alert alert-warning">
Ya existe una cuenta con ese correo en este navegador.
</div>`;

return;

}

users[email] = {

name: name,

password: password

};

localStorage.setItem(
'cecytoVialUsers',
JSON.stringify(users)
);

sessionStorage.setItem(
'cecytoVialSession',
JSON.stringify({

name: name,

email: email

})
);

}


// INICIAR SESIÓN

else {

if (
!users[email] ||
users[email].password !== password
) {

message.innerHTML = `
<div class="alert alert-danger">
No encontramos esa cuenta o la contraseña no coincide.
Si es la primera vez, crea una cuenta.
</div>`;

return;

}

sessionStorage.setItem(
'cecytoVialSession',
JSON.stringify({

name: users[email].name,

email: email

})
);

}

updateAccountUI();

showPage('home');

});


// =====================================================
// 11. PROTEGER TEXTO HTML
// =====================================================

function escapeHtml(value) {

return String(value).replace(/[&<>"']/g, ch => ({

'&': '&amp;',

'<': '&lt;',

'>': '&gt;',

'"': '&quot;',

"'": '&#39;'

}[ch]));

}


// =====================================================
// 12. CUESTIONARIO DE SEGURIDAD VIAL
// =====================================================

$('quizForm').addEventListener('submit', (event) => {

event.preventDefault();

const answers = {

q1: 'b',

q2: 'c',

q3: 'a',

q4: 'b',

q5: 'a'

};

let score = 0;

for (const [q, answer] of Object.entries(answers)) {

const selected = document.querySelector(
`input[name="${q}"]:checked`
);

if (selected && selected.value === answer) {

score++;

}

}

const result = $('quizResult');

const calificacion = (score / 5) * 100;

if (score === 5) {

result.innerHTML = `

<div class="alert alert-success">

<strong>Resultado: ${score} de 5.</strong>

¡Excelente! Tienes muy presentes las reglas básicas.

</div>

`;

} else {

result.innerHTML = `

<div class="alert alert-info">

<strong>Resultado: ${score} de 5.</strong>

Sigue aprendiendo: revisa los temas y vuelve a intentarlo.

</div>

`;

}


// GENERAR RECONOCIMIENTO

if (calificacion >= 80) {

const sesion = JSON.parse(
sessionStorage.getItem('cecytoVialSession')
);

if (sesion) {

generarReconocimiento(
sesion.name,
calificacion
);

}

} else {

$('reconocimiento').hidden = true;

}

});


// =====================================================
// 13. GENERAR RECONOCIMIENTO
// =====================================================

function generarReconocimiento(nombre, calificacion) {

const reconocimiento = $('reconocimiento');

if (!reconocimiento) return;

$('nombreReconocimiento').textContent =
escapeHtml(nombre);

$('calificacionReconocimiento').textContent =
calificacion + '%';

$('fechaReconocimiento').textContent =
new Date().toLocaleDateString('es-MX');

reconocimiento.hidden = false;

reconocimiento.scrollIntoView({

behavior: 'smooth',

block: 'center'

});

}


// =====================================================
// 14. IMPRIMIR TARJETA
// =====================================================

function imprimirTarjeta() {

window.print();

}


// =====================================================
// 15. IMPRIMIR RECONOCIMIENTO
// =====================================================

function imprimirReconocimiento() {

window.print();

}


// =====================================================
// 16. INICIAR EL SITIO
// =====================================================

renderCards();

updateAccountUI();

if (sessionStorage.getItem('cecytoVialSession')) {

showPage('home');

} else {

showPage('welcome');

}