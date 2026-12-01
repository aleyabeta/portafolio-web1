// Filtro por unidad y buscador de actividades del portafolio de Josue Carlos Soliz.
const botonesFiltro = [...document.querySelectorAll('[data-filter]')];
const buscador = document.querySelector('#buscar');
const unidades = [...document.querySelectorAll('.unit-block')];
const resultados = document.querySelector('#resultados');
const sinResultados = document.querySelector('#sin-resultados');
let unidadActual = 'todas';

// Quita tildes y mayúsculas para que "práctica" coincida con "practica".
function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function filtrar() {
  const termino = normalizar(buscador.value.trim());
  let totalVisibles = 0;

  unidades.forEach(unidad => {
    const tarjetas = [...unidad.querySelectorAll('.activity-item')];
    const unidadCoincide = unidadActual === 'todas' || unidad.dataset.unidad === unidadActual;
    let visiblesEnUnidad = 0;

    tarjetas.forEach(tarjeta => {
      const coincide = unidadCoincide && normalizar(tarjeta.textContent).includes(termino);
      tarjeta.hidden = !coincide;
      if (coincide) visiblesEnUnidad++;
    });

    unidad.hidden = visiblesEnUnidad === 0;
    const contador = unidad.querySelector('[data-total]');
    if (contador) {
      contador.textContent = termino && visiblesEnUnidad !== tarjetas.length
        ? `${visiblesEnUnidad} de ${tarjetas.length} actividades`
        : `${tarjetas.length} actividades`;
    }
    totalVisibles += visiblesEnUnidad;
  });

  sinResultados.hidden = totalVisibles !== 0;
  resultados.textContent = `Mostrando ${totalVisibles} ${totalVisibles === 1 ? 'actividad' : 'actividades'}`;
}

function seleccionarUnidad(unidad) {
  unidadActual = unidad;
  botonesFiltro.forEach(boton => {
    const activo = boton.dataset.filter === unidad;
    boton.classList.toggle('active', activo);
    boton.setAttribute('aria-pressed', String(activo));
  });
  filtrar();
}

botonesFiltro.forEach(boton => boton.addEventListener('click', () => seleccionarUnidad(boton.dataset.filter)));
buscador.addEventListener('input', filtrar);
document.querySelector('#limpiar').addEventListener('click', () => {
  buscador.value = '';
  seleccionarUnidad('todas');
  buscador.focus();
});
filtrar();
