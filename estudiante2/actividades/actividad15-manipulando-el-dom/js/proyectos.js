/* =========================================================
   proyectos.js — Proyectos personales y profesionales
   ========================================================= */

// ---------- [CLASES + ATRIBUTOS] Filtrar tarjetas por categoría ----------
const botonesFiltro = document.querySelectorAll("#filtros button");
const proyectos = document.querySelectorAll(".proyecto");
const contador = document.getElementById("contadorProyectos");

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    const filtro = boton.dataset.filtro;          // lee data-filtro

    botonesFiltro.forEach((b) => b.classList.remove("active"));
    boton.classList.add("active");

    let visibles = 0;
    proyectos.forEach((proyecto) => {
      const categoria = proyecto.getAttribute("data-categoria");
      if (filtro === "todos" || categoria === filtro) {
        proyecto.classList.remove("oculto");      // quitar clase → visible
        visibles++;
      } else {
        proyecto.classList.add("oculto");         // agregar clase → oculto
      }
    });
    contador.textContent = visibles;
  });
});

// ---------- [CONTENIDO] Llenar el modal con los datos del botón pulsado ----------
const modal = document.getElementById("modalProyecto");
modal.addEventListener("show.bs.modal", (evento) => {
  const boton = evento.relatedTarget;             // el botón que abrió el modal
  document.getElementById("modalTitulo").textContent = boton.dataset.titulo;
  document.getElementById("modalCuerpo").innerHTML =
    `<p>${boton.dataset.detalle}</p><p class="text-muted small mb-0"><i class="bi bi-info-circle"></i> Información cargada desde atributos data-*</p>`;
});

// ---------- [ESTILOS] Sombra de color al pasar sobre la tarjeta ----------
document.querySelectorAll(".tarjeta-proyecto").forEach((tarjeta) => {
  tarjeta.addEventListener("mouseenter", () => {
    tarjeta.style.boxShadow = "0 10px 25px rgba(242, 165, 65, .55)";
  });
  tarjeta.addEventListener("mouseleave", () => {
    tarjeta.style.boxShadow = "";                 // vuelve al estilo del CSS
  });
});
