// Cambiar entre modo claro y oscuro y recordar la preferencia del usuario.
const botonTema = document.querySelector('#tema');
let tema = 'dark';
try {
  if (localStorage.getItem('devportfolio-tema') === 'light') tema = 'light';
} catch (error) { /* El sitio funciona aunque el navegador bloquee el almacenamiento. */ }

function aplicarTema() {
  document.documentElement.setAttribute('data-bs-theme', tema);
  if (botonTema) {
    botonTema.textContent = tema === 'dark' ? 'Modo claro' : 'Modo oscuro';
    botonTema.setAttribute('aria-pressed', String(tema === 'light'));
  }
}

aplicarTema();
if (botonTema) {
  botonTema.addEventListener('click', () => {
    tema = tema === 'dark' ? 'light' : 'dark';
    aplicarTema();
    try { localStorage.setItem('devportfolio-tema', tema); } catch (error) { /* Sin almacenamiento. */ }
  });
}

// Cerrar el menú móvil al elegir una sección.
const menu = document.querySelector('#menu');
if (menu && typeof bootstrap !== 'undefined') {
  menu.querySelectorAll('a.nav-link').forEach(enlace => {
    enlace.addEventListener('click', () => {
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    });
  });
}
