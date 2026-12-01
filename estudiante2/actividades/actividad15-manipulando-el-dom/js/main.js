/* =========================================================
   main.js — Código común a TODAS las páginas
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ---------- [CLASES + ATRIBUTOS] Marcar el enlace activo del menú ----------
  const paginaActual = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach((enlace) => {
    if (enlace.getAttribute("href") === paginaActual) {
      enlace.classList.add("active");                 // agrega clase
      enlace.setAttribute("aria-current", "page");    // modifica atributo
    }
  });

  // ---------- [CLASES] Tema claro / oscuro con classList.toggle ----------
  const btnTema = document.getElementById("btnTema");
  if (localStorage.getItem("tema") === "oscuro") document.body.classList.add("tema-oscuro");

  btnTema.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("tema-oscuro");
    btnTema.innerHTML = oscuro
      ? '<i class="bi bi-sun"></i> Claro'
      : '<i class="bi bi-moon"></i> Oscuro';
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
  });
  if (document.body.classList.contains("tema-oscuro")) {
    btnTema.innerHTML = '<i class="bi bi-sun"></i> Claro';
  }

  // ---------- [CONTENIDO] Año actual en el pie de página ----------
  document.getElementById("anio").textContent = new Date().getFullYear();

  // ---------- [EVENTOS + ESTILOS] Botón "volver arriba" con scroll ----------
  const btnArriba = document.getElementById("btnArriba");
  window.addEventListener("scroll", () => {
    btnArriba.style.display = window.scrollY > 300 ? "block" : "none";
  });
  btnArriba.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
});
