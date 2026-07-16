/* ===================================================================
   CINEVAULT · Actividad 5 — Funcionalidad con JavaScript
   Todo el comportamiento de la página vive en este archivo.
   Está organizado según las 5 funciones principales (ver FUNCIONES.md):

     1. Inicio de sesión con cuentas locales (localStorage)
     2. Navegación por pestañas sin recargar la página
     3. Cartelera interactiva: buscador, filtros y ficha de película
     4. Favoritas e historial con estadísticas de perfil
     5. Recomendaciones automáticas según tus gustos

   No usa librerías externas: solo JavaScript del navegador.
==================================================================== */

"use strict";

/* ===================================================================
   CATÁLOGO DE PELÍCULAS
   Antes cada película estaba escrita a mano en el HTML. Ahora es un
   arreglo de objetos y JavaScript "dibuja" las tarjetas por nosotros.
==================================================================== */
const PELICULAS = [
  { id: "casablanca",         titulo: "Casablanca",           anio: 1942, generos: ["Drama", "Romance"],            calificacion: 8.5,
    sinopsis: "En plena Segunda Guerra Mundial, Rick, el cínico dueño de un café, reencuentra a un viejo amor y debe elegir entre su corazón y una causa más grande que él." },
  { id: "godfather",          titulo: "The Godfather",        anio: 1972, generos: ["Drama", "Crimen"],             calificacion: 9.2,
    sinopsis: "El joven Michael Corleone es arrastrado poco a poco al imperio criminal de su familia." },
  { id: "12-angry-men",       titulo: "12 Angry Men",         anio: 1957, generos: ["Drama"],                       calificacion: 9.0,
    sinopsis: "Un jurado de doce hombres debe decidir por unanimidad el destino de un joven acusado de asesinato." },
  { id: "vertigo",            titulo: "Vertigo",              anio: 1958, generos: ["Thriller", "Misterio"],        calificacion: 8.3,
    sinopsis: "Un detective con miedo a las alturas cae en una obsesión peligrosa con una mujer misteriosa." },
  { id: "psycho",             titulo: "Psycho",               anio: 1960, generos: ["Thriller", "Terror"],          calificacion: 8.5,
    sinopsis: "Tras un robo, Marion se refugia en el motel del inquietante Norman Bates." },
  { id: "rear-window",        titulo: "Rear Window",          anio: 1954, generos: ["Thriller", "Misterio"],        calificacion: 8.5,
    sinopsis: "Un fotógrafo inmovilizado cree haber presenciado un crimen desde la ventana de su apartamento." },
  { id: "citizen-kane",       titulo: "Citizen Kane",         anio: 1941, generos: ["Drama", "Noir"],               calificacion: 8.3,
    sinopsis: "Un periodista investiga el significado de la última palabra del magnate Kane: «Rosebud»." },
  { id: "sunset-boulevard",   titulo: "Sunset Boulevard",     anio: 1950, generos: ["Noir", "Drama"],               calificacion: 8.4,
    sinopsis: "Un guionista queda atrapado en la mansión de una olvidada estrella del cine mudo." },
  { id: "the-third-man",      titulo: "The Third Man",        anio: 1949, generos: ["Noir", "Misterio"],            calificacion: 8.1,
    sinopsis: "En la Viena de posguerra, un escritor investiga la extraña muerte de su mejor amigo." },
  { id: "singin-in-the-rain", titulo: "Singin' in the Rain",  anio: 1952, generos: ["Musical", "Comedia"],          calificacion: 8.3,
    sinopsis: "Hollywood pasa del cine mudo al sonoro entre risas, romance y mucho baile." },
  { id: "some-like-it-hot",   titulo: "Some Like It Hot",     anio: 1959, generos: ["Comedia"],                     calificacion: 8.2,
    sinopsis: "Dos músicos huyen de la mafia disfrazándose en una banda musical femenina." },
  { id: "roman-holiday",      titulo: "Roman Holiday",        anio: 1953, generos: ["Romance", "Comedia"],          calificacion: 8.0,
    sinopsis: "Una princesa escapa de sus deberes reales y vive un día de libertad por Roma." },
  { id: "north-by-northwest", titulo: "North by Northwest",   anio: 1959, generos: ["Thriller", "Aventura"],        calificacion: 8.3,
    sinopsis: "Un publicista es confundido con un espía y perseguido por todo el país." },
  { id: "gone-with-the-wind", titulo: "Gone with the Wind",   anio: 1939, generos: ["Drama", "Romance"],            calificacion: 8.2,
    sinopsis: "Scarlett O'Hara lucha por sobrevivir al derrumbe del viejo Sur durante la Guerra Civil." },
  { id: "metropolis",         titulo: "Metropolis",           anio: 1927, generos: ["Ciencia ficción", "Drama"],    calificacion: 8.3,
    sinopsis: "En una ciudad futurista dividida entre obreros y poderosos, un mediador intenta unir el cerebro y las manos." },
];

/* Ruta del póster de una película (los archivos usan el mismo id) */
function rutaPoster(peli) { return "imagenes/" + peli.id + ".jpg"; }

/* Busca una película por su id */
function pelicula(id) { return PELICULAS.find(p => p.id === id); }

/* Atajo para no escribir document.querySelector a cada rato */
const $ = sel => document.querySelector(sel);

/* ===================================================================
   FUNCIÓN 1 · INICIO DE SESIÓN CON CUENTAS LOCALES
   Las cuentas se guardan en localStorage (la memoria del navegador),
   así que cada usuario conserva sus favoritas y su historial aunque
   cierre la página. Es una simulación educativa: nada sale de tu PC.
==================================================================== */
const CLAVE_USUARIOS = "cinevault_usuarios";
const CLAVE_SESION   = "cinevault_sesion";

function cargarUsuarios() {
  return JSON.parse(localStorage.getItem(CLAVE_USUARIOS) || "{}");
}
function guardarUsuarios(usuarios) {
  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
}

/* Devuelve los datos del usuario con la sesión abierta (o null) */
function usuarioActual() {
  const nombre = localStorage.getItem(CLAVE_SESION);
  if (!nombre) return null;
  const usuarios = cargarUsuarios();
  return usuarios[nombre] ? { nombre, datos: usuarios[nombre] } : null;
}

/* Guarda los cambios (favoritas/historial) del usuario actual */
function guardarUsuarioActual(sesion) {
  const usuarios = cargarUsuarios();
  usuarios[sesion.nombre] = sesion.datos;
  guardarUsuarios(usuarios);
}

function errorLogin(texto) {
  const m = $("#mensaje-login");
  m.textContent = texto;
  m.hidden = false;
}

function iniciarSesion(nombre, clave) {
  const usuarios = cargarUsuarios();
  if (!usuarios[nombre])              return errorLogin("Ese usuario no existe. ¿Quieres crear la cuenta?");
  if (usuarios[nombre].clave !== clave) return errorLogin("Contraseña incorrecta.");
  localStorage.setItem(CLAVE_SESION, nombre);
  entrarALaApp();
}

function crearCuenta(nombre, clave) {
  if (nombre.length < 3) return errorLogin("El usuario debe tener al menos 3 letras.");
  if (clave.length < 4)  return errorLogin("La contraseña debe tener al menos 4 caracteres.");
  const usuarios = cargarUsuarios();
  if (usuarios[nombre])  return errorLogin("Ese usuario ya existe. Prueba iniciar sesión.");
  /* Cada cuenta nueva empieza con sus listas vacías */
  usuarios[nombre] = { clave, favoritas: [], historial: [] };
  guardarUsuarios(usuarios);
  localStorage.setItem(CLAVE_SESION, nombre);
  entrarALaApp();
  avisar("¡Bienvenido a la bóveda, " + nombre + "!");
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  $("#app").hidden = true;
  $("#pantalla-login").hidden = false;
  $("#campo-usuario").value = "";
  $("#campo-clave").value = "";
  $("#mensaje-login").hidden = true;
}

/* Oculta el login, muestra la app y dibuja todo el contenido */
function entrarALaApp() {
  const sesion = usuarioActual();
  if (!sesion) return;
  $("#pantalla-login").hidden = true;
  $("#app").hidden = false;
  $("#saludo").textContent = "Hola, " + sesion.nombre;
  $("#contacto-nombre").value = sesion.nombre;
  dibujarTodo();
}

/* ===================================================================
   FUNCIÓN 2 · NAVEGACIÓN POR PESTAÑAS (SIN RECARGAR)
   Cada botón del menú muestra su sección y oculta las demás.
   La página nunca se recarga: eso es una "SPA" (single page app).
==================================================================== */
function mostrarSeccion(nombre) {
  document.querySelectorAll(".seccion").forEach(s => { s.hidden = (s.id !== nombre); });
  document.querySelectorAll(".pestania").forEach(b => {
    b.classList.toggle("activa", b.dataset.seccion === nombre);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===================================================================
   FUNCIÓN 3 · CARTELERA INTERACTIVA
   El buscador filtra por título mientras escribes y los "chips"
   filtran por género. Al hacer clic en un póster se abre la ficha.
==================================================================== */
let generoActivo = "Todos";

/* Quita tildes y pasa a minúsculas para que la búsqueda sea flexible */
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function dibujarChips() {
  const generos = ["Todos", ...new Set(PELICULAS.flatMap(p => p.generos))];
  $("#chips-generos").innerHTML = generos.map(g =>
    `<button class="chip ${g === generoActivo ? "activo" : ""}" data-genero="${g}">${g}</button>`
  ).join("");
}

function dibujarCartelera() {
  const texto = normalizar($("#campo-busqueda").value.trim());
  const visibles = PELICULAS.filter(p => {
    const coincideTexto  = normalizar(p.titulo).includes(texto);
    const coincideGenero = generoActivo === "Todos" || p.generos.includes(generoActivo);
    return coincideTexto && coincideGenero;
  });
  $("#grilla-cartelera").innerHTML = visibles.map(p => tarjetaHTML(p)).join("");
  $("#sin-resultados").hidden = visibles.length > 0;
}

/* Genera el HTML de una tarjeta de película (se reutiliza en
   la cartelera y en las recomendadas) */
function tarjetaHTML(p, etiqueta) {
  const sesion = usuarioActual();
  const esFavorita = sesion.datos.favoritas.includes(p.id);
  const yaVista    = sesion.datos.historial.some(h => h.id === p.id);
  return `
    <article class="tarjeta-peli" data-id="${p.id}">
      <div class="poster-caja" data-accion="ficha">
        <img src="${rutaPoster(p)}" alt="Póster de ${p.titulo}" />
        <span class="nota">★ ${p.calificacion.toFixed(1)}</span>
        ${etiqueta ? `<span class="etiqueta-recomendada">${etiqueta}</span>` : ""}
      </div>
      <h3>${p.titulo} (${p.anio})</h3>
      <p class="generos">${p.generos.join(", ")}</p>
      <div class="acciones">
        <button data-accion="favorita" class="${esFavorita ? "activo" : ""}">
          ${esFavorita ? "★ Favorita" : "☆ Favorita"}
        </button>
        <button data-accion="vista" class="${yaVista ? "activo" : ""}">
          ${yaVista ? "✔ Vista" : "Ya la vi"}
        </button>
      </div>
    </article>`;
}

/* Abre la ventana modal con la ficha completa de la película */
function abrirFicha(id) {
  const p = pelicula(id);
  $("#contenido-ficha").innerHTML = `
    <div class="ficha-cuerpo">
      <img src="${rutaPoster(p)}" alt="Póster de ${p.titulo}" />
      <div class="ficha-datos">
        <h3>${p.titulo} (${p.anio})</h3>
        <p><strong>Género:</strong> ${p.generos.join(", ")}</p>
        <p><strong>Calificación:</strong> ★ ${p.calificacion.toFixed(1)} / 10</p>
        <p>${p.sinopsis}</p>
      </div>
    </div>`;
  $("#ficha").showModal();
}

/* ===================================================================
   FUNCIÓN 4 · FAVORITAS E HISTORIAL CON ESTADÍSTICAS
   Cada acción se guarda en la cuenta del usuario. La pestaña
   "Mi historial" calcula las estadísticas en el momento.
==================================================================== */
function alternarFavorita(id) {
  const sesion = usuarioActual();
  const i = sesion.datos.favoritas.indexOf(id);
  if (i >= 0) {
    sesion.datos.favoritas.splice(i, 1);
    avisar("Quitada de favoritas");
  } else {
    sesion.datos.favoritas.push(id);
    avisar("★ Añadida a favoritas");
  }
  guardarUsuarioActual(sesion);
  dibujarTodo();
}

function marcarVista(id) {
  const sesion = usuarioActual();
  if (sesion.datos.historial.some(h => h.id === id)) {
    avisar("Esa ya está en tu historial");
    return;
  }
  /* Guardamos también la fecha para mostrarla en el historial */
  sesion.datos.historial.unshift({ id, fecha: new Date().toISOString() });
  guardarUsuarioActual(sesion);
  avisar("✔ Añadida a tu historial");
  dibujarTodo();
}

function quitarDelHistorial(id) {
  const sesion = usuarioActual();
  sesion.datos.historial = sesion.datos.historial.filter(h => h.id !== id);
  guardarUsuarioActual(sesion);
  dibujarTodo();
}

function vaciarHistorial() {
  const sesion = usuarioActual();
  sesion.datos.historial = [];
  guardarUsuarioActual(sesion);
  avisar("Historial vacío");
  dibujarTodo();
}

/* Cuenta cuántos puntos tiene cada género según favoritas (x2)
   y vistas (x1). Se usa para el perfil y las recomendaciones. */
function puntosPorGenero() {
  const sesion = usuarioActual();
  const puntos = {};
  sesion.datos.favoritas.forEach(id =>
    pelicula(id).generos.forEach(g => { puntos[g] = (puntos[g] || 0) + 2; }));
  sesion.datos.historial.forEach(h =>
    pelicula(h.id).generos.forEach(g => { puntos[g] = (puntos[g] || 0) + 1; }));
  return puntos;
}

function dibujarHistorial() {
  const sesion = usuarioActual();
  const vistas = sesion.datos.historial;
  const favoritas = sesion.datos.favoritas;

  /* --- Tabla de estadísticas calculadas al momento --- */
  const puntos = puntosPorGenero();
  const generoTop = Object.keys(puntos).length
    ? Object.entries(puntos).sort((a, b) => b[1] - a[1])[0][0]
    : "Aún por descubrir";
  $("#tabla-perfil tbody").innerHTML = `
    <tr><td>Películas vistas</td><td>${vistas.length}</td></tr>
    <tr><td>Favoritas</td><td>${favoritas.length}</td></tr>
    <tr><td>Horas de cine (aprox.)</td><td>${vistas.length * 2}</td></tr>
    <tr><td>Género preferido</td><td>${generoTop}</td></tr>`;

  /* --- Lista de favoritas --- */
  $("#sin-favoritas").hidden = favoritas.length > 0;
  $("#lista-favoritas").innerHTML = favoritas.map(id => {
    const p = pelicula(id);
    return `<li>★ ${p.titulo} (${p.anio})</li>`;
  }).join("");

  /* --- Lista del historial con fecha y botón para quitar --- */
  $("#sin-historial").hidden = vistas.length > 0;
  $("#boton-vaciar").hidden = vistas.length === 0;
  $("#lista-historial").innerHTML = vistas.map(h => {
    const p = pelicula(h.id);
    const fecha = new Date(h.fecha).toLocaleDateString("es", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
    return `<li>✔ ${p.titulo}
              <span class="fecha">${fecha}</span>
              <button class="quitar" data-quitar="${h.id}" title="Quitar">✕</button>
            </li>`;
  }).join("");
}

/* ===================================================================
   FUNCIÓN 5 · RECOMENDACIONES AUTOMÁTICAS
   El algoritmo suma puntos a cada película pendiente según cuánto
   coinciden sus géneros con lo que has visto y marcado como
   favorito. Si todavía no hay datos, recomienda las mejores.
==================================================================== */
function dibujarRecomendadas() {
  const sesion = usuarioActual();
  const puntos = puntosPorGenero();
  const yaConocidas = new Set([
    ...sesion.datos.favoritas,
    ...sesion.datos.historial.map(h => h.id),
  ]);
  const pendientes = PELICULAS.filter(p => !yaConocidas.has(p.id));

  /* ¿Ya viste todo el catálogo? ¡Felicitaciones, cinéfilo! */
  if (pendientes.length === 0) {
    $("#texto-recomendadas").textContent =
      "¡Ya conoces toda la bóveda! No nos queda nada para recomendarte.";
    $("#grilla-recomendadas").innerHTML = "";
    return;
  }

  const hayGustos = Object.keys(puntos).length > 0;
  let elegidas;

  if (hayGustos) {
    /* Puntaje = coincidencia de géneros + calificación de desempate */
    elegidas = pendientes
      .map(p => ({
        peli: p,
        puntaje: p.generos.reduce((s, g) => s + (puntos[g] || 0), 0) + p.calificacion / 10,
        coincidencia: p.generos.filter(g => puntos[g]).sort((a, b) => puntos[b] - puntos[a])[0],
      }))
      .sort((a, b) => b.puntaje - a.puntaje)
      .slice(0, 6);
    const generosTop = Object.entries(puntos)
      .sort((a, b) => b[1] - a[1]).slice(0, 2).map(e => e[0]);
    $("#texto-recomendadas").textContent =
      "Elegidas para ti porque te gusta: " + generosTop.join(" y ") + ".";
  } else {
    elegidas = pendientes
      .map(p => ({ peli: p, coincidencia: null }))
      .sort((a, b) => b.peli.calificacion - a.peli.calificacion)
      .slice(0, 6);
    $("#texto-recomendadas").textContent =
      "Todavía no te conocemos: estas son las joyas mejor calificadas de la bóveda. " +
      "Marca películas como vistas o favoritas y las recomendaciones se ajustarán a tus gustos.";
  }

  $("#grilla-recomendadas").innerHTML = elegidas
    .map(e => tarjetaHTML(e.peli, e.coincidencia ? "Porque te gusta " + e.coincidencia : "Joya de la bóveda"))
    .join("");
}

/* ===================================================================
   EXTRAS: inicio dinámico, validación de contacto y notificaciones
==================================================================== */

/* La "película de la semana" cambia sola: se elige con el número
   de la semana del año, así todas pasan por la portada */
function dibujarInicio() {
  const ahora = new Date();
  const inicioAnio = new Date(ahora.getFullYear(), 0, 1);
  const semana = Math.floor((ahora - inicioAnio) / (7 * 24 * 60 * 60 * 1000));
  const p = PELICULAS[semana % PELICULAS.length];

  $("#destacada").innerHTML = `
    <div class="destacada-tarjeta">
      <img src="${rutaPoster(p)}" alt="Póster de ${p.titulo}" data-id="${p.id}" data-accion="ficha" />
      <div class="destacada-info">
        <h3>${p.titulo} (${p.anio})</h3>
        <p><strong>Género:</strong> ${p.generos.join(", ")}</p>
        <p><strong>Calificación:</strong> ★ ${p.calificacion.toFixed(1)} / 10</p>
        <p>${p.sinopsis}</p>
        <span class="sello">Clásico imprescindible del cine</span>
      </div>
    </div>`;

  /* Top 5 de tendencias: el catálogo ordenado por calificación */
  const top = [...PELICULAS].sort((a, b) => b.calificacion - a.calificacion).slice(0, 5);
  $("#lista-tendencias").innerHTML = top.map(t =>
    `<li data-id="${t.id}" data-accion="ficha">${t.titulo} · ${t.generos[0]}, ${t.anio}
       <span class="puntaje">★ ${t.calificacion.toFixed(1)}</span></li>`
  ).join("");
}

/* Validación del formulario de contacto antes de "enviar" */
function validarContacto(evento) {
  evento.preventDefault();
  const nombre  = $("#contacto-nombre").value.trim();
  const correo  = $("#contacto-correo").value.trim();
  const mensaje = $("#contacto-mensaje").value.trim();
  const error   = $("#mensaje-contacto");

  if (nombre.length < 3)                   { error.textContent = "Escribe tu nombre (mínimo 3 letras)."; error.hidden = false; return; }
  if (!/^\S+@\S+\.\S+$/.test(correo))      { error.textContent = "Ese correo no parece válido (ej: tu@correo.com)."; error.hidden = false; return; }
  if (mensaje.length < 10)                 { error.textContent = "Cuéntanos un poco más: mínimo 10 caracteres."; error.hidden = false; return; }

  error.hidden = true;
  $("#formulario-contacto").reset();
  $("#contacto-nombre").value = usuarioActual().nombre;
  avisar("¡Gracias! Tu recomendación quedó registrada 🎬");
}

/* Notificación pequeña que aparece abajo y se va sola */
let temporizadorToast = null;
function avisar(texto) {
  const toast = $("#toast");
  toast.textContent = texto;
  toast.hidden = false;
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => { toast.hidden = true; }, 2200);
}

/* Redibuja todas las secciones (se llama tras cada acción) */
function dibujarTodo() {
  dibujarInicio();
  dibujarChips();
  dibujarCartelera();
  dibujarRecomendadas();
  dibujarHistorial();
}

/* ===================================================================
   CONEXIÓN DE EVENTOS
   Aquí "escuchamos" los clics y la escritura del usuario.
==================================================================== */

/* --- Login --- */
$("#formulario-login").addEventListener("submit", e => {
  e.preventDefault();
  iniciarSesion($("#campo-usuario").value.trim(), $("#campo-clave").value);
});
$("#boton-registro").addEventListener("click", () => {
  crearCuenta($("#campo-usuario").value.trim(), $("#campo-clave").value);
});
$("#boton-salir").addEventListener("click", cerrarSesion);

/* --- Pestañas --- */
document.querySelectorAll(".pestania").forEach(boton => {
  boton.addEventListener("click", () => mostrarSeccion(boton.dataset.seccion));
});

/* --- Buscador y chips de género --- */
$("#campo-busqueda").addEventListener("input", dibujarCartelera);
$("#chips-generos").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  generoActivo = chip.dataset.genero;
  dibujarChips();
  dibujarCartelera();
});

/* --- Clics dentro de las grillas, el inicio y el historial.
       Usamos "delegación de eventos": un solo escuchador en el
       documento atiende los botones de todas las tarjetas. --- */
document.addEventListener("click", e => {
  const quitar = e.target.closest("[data-quitar]");
  if (quitar) { quitarDelHistorial(quitar.dataset.quitar); return; }

  const objetivo = e.target.closest("[data-accion]");
  if (!objetivo) return;
  const tarjeta = objetivo.closest("[data-id]") || objetivo;
  const id = tarjeta.dataset.id;
  if (!id) return;

  if (objetivo.dataset.accion === "ficha")    abrirFicha(id);
  if (objetivo.dataset.accion === "favorita") alternarFavorita(id);
  if (objetivo.dataset.accion === "vista")    marcarVista(id);
});

/* --- Ficha modal y contacto --- */
$("#cerrar-ficha").addEventListener("click", () => $("#ficha").close());
$("#boton-vaciar").addEventListener("click", vaciarHistorial);
$("#formulario-contacto").addEventListener("submit", validarContacto);

/* ===================================================================
   ARRANQUE: si ya había una sesión guardada, entra directo.
==================================================================== */
if (usuarioActual()) entrarALaApp();
