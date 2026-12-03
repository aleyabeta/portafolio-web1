// Renderizado de tarjetas, búsqueda y filtros del portafolio individual.
const lista = document.querySelector('#lista-actividades');
const buscador = document.querySelector('#buscar');
const filtros = [...document.querySelectorAll('[data-filter]')];
const resultados = document.querySelector('#resultados');
const sinResultados = document.querySelector('#sin-resultados');
let categoriaActual = 'todas';

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function elemento(etiqueta, clases, texto) {
  const nodo = document.createElement(etiqueta);
  if (clases) nodo.className = clases;
  if (texto !== undefined) nodo.textContent = texto;
  return nodo;
}

function crearTarjeta(actividad) {
  const columna = elemento('div', 'col');
  const tarjeta = elemento('article', 'activity-card');
  const media = elemento('div', 'activity-media');
  function mostrarMarcador() {
    media.replaceChildren(elemento('span', 'media-icon', '</>'), elemento('span', 'small', 'Captura pendiente'));
  }
  if (actividad.captura) {
    const imagen = elemento('img');
    imagen.src = actividad.captura;
    imagen.alt = 'Captura de ' + actividad.titulo;
    imagen.loading = 'lazy';
    imagen.addEventListener('error', mostrarMarcador, { once: true });
    media.append(imagen);
  } else {
    mostrarMarcador();
  }
  const contenido = elemento('div', 'activity-content');
  const superior = elemento('div', 'activity-top');
  superior.append(elemento('span', 'activity-tag', actividad.categoria), elemento('span', 'activity-number', String(actividad.id).padStart(2, '0')));
  const acciones = elemento('div', 'activity-actions');
  if (!actividad.pendiente && actividad.enlace) {
    const enlace = elemento('a', 'btn btn-accent btn-sm', actividad.categoria === 'Investigación' ? 'Ver documento ↗' : 'Ver actividad ↗');
    enlace.href = actividad.enlace;
    if (actividad.categoria === 'Investigación') { enlace.target = '_blank'; enlace.rel = 'noopener'; }
    acciones.append(enlace);
  } else {
    acciones.append(elemento('span', 'activity-pending', 'Vista previa pendiente'));
  }
  contenido.append(superior, elemento('h3', '', actividad.titulo), elemento('p', 'muted-copy', actividad.descripcion), acciones);
  tarjeta.append(media, contenido);
  columna.append(tarjeta);
  return columna;
}

function renderizar() {
  const termino = normalizar(buscador.value.trim());
  const visibles = actividades.filter(a => {
    const coincideCategoria = categoriaActual === 'todas' || a.categoria === categoriaActual;
    const coincideBusqueda = normalizar(`${a.titulo} ${a.descripcion} ${a.categoria}`).includes(termino);
    return coincideCategoria && coincideBusqueda;
  });
  lista.replaceChildren(...visibles.map(crearTarjeta));
  sinResultados.hidden = visibles.length !== 0;
  resultados.textContent = `${visibles.length} ${visibles.length === 1 ? 'actividad' : 'actividades'} de ${actividades.length}`;
}

function seleccionarCategoria(categoria) {
  categoriaActual = categoria;
  filtros.forEach(boton => {
    const activo = boton.dataset.filter === categoria;
    boton.classList.toggle('active', activo);
    boton.setAttribute('aria-pressed', String(activo));
  });
  renderizar();
}

filtros.forEach(boton => boton.addEventListener('click', () => seleccionarCategoria(boton.dataset.filter)));
buscador.addEventListener('input', renderizar);
document.querySelector('#limpiar').addEventListener('click', () => {
  buscador.value = '';
  seleccionarCategoria('todas');
  buscador.focus();
});
renderizar();
