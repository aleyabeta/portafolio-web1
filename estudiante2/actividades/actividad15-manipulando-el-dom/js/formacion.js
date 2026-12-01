/* =========================================================
   formacion.js — Formación académica
   ========================================================= */

// ---------- [ATRIBUTOS] Galería: getAttribute / setAttribute sobre <img> ----------
const imagenPrincipal = document.getElementById("imagenPrincipal");
const descripcion = document.getElementById("descripcionImagen");
const srcActual = document.getElementById("srcActual");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach((mini) => {
  mini.addEventListener("click", () => {
    const nuevaRuta = mini.getAttribute("src");      // consultar atributo
    const nuevoAlt = mini.getAttribute("alt");

    imagenPrincipal.setAttribute("src", nuevaRuta);  // modificar atributo
    imagenPrincipal.setAttribute("alt", nuevoAlt);
    descripcion.textContent = nuevoAlt;
    srcActual.textContent = imagenPrincipal.getAttribute("src");

    miniaturas.forEach((m) => m.classList.remove("seleccionada"));
    mini.classList.add("seleccionada");
  });
});

// ---------- [ATRIBUTOS] data-* con dataset, hasAttribute y removeAttribute ----------
const cursos = document.querySelectorAll("#listaCursos li");
let total = 0;
cursos.forEach((curso) => {
  if (curso.hasAttribute("data-horas")) {
    total += Number(curso.dataset.horas);
  }
});
document.getElementById("totalHoras").textContent = total + " horas";

document.getElementById("switchHoras").addEventListener("change", (e) => {
  cursos.forEach((curso) => {
    const badge = curso.querySelector(".badge");
    if (e.target.checked) {
      badge.setAttribute("data-anio", badge.textContent);   // guardar el año original
      badge.textContent = curso.dataset.horas + " h";
      badge.setAttribute("title", "Duración del curso");
    } else {
      badge.textContent = badge.getAttribute("data-anio");
      badge.removeAttribute("data-anio");                   // eliminar atributo
      badge.removeAttribute("title");
    }
  });
});
