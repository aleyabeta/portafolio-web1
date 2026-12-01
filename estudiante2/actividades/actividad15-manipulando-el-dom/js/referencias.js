/* =========================================================
   referencias.js — Referencias laborales
   ========================================================= */

const lista = document.getElementById("listaReferencias");
const avisoVacio = document.getElementById("sinReferencias");

function actualizarAviso() {
  avisoVacio.classList.toggle("d-none", lista.children.length > 0);
}

// ---------- [CREAR E INSERTAR] Construir una tarjeta de referencia ----------
function crearReferencia(nombre, cargo, telefono) {
  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjeta p-3 d-flex justify-content-between align-items-center referencia referencia-nueva";

  const info = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = nombre;                         // textContent: evita inyectar HTML
  const small = document.createElement("small");
  small.textContent = `${cargo} · ${telefono}`;
  info.append(strong, document.createElement("br"), small);

  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn btn-sm btn-outline-danger eliminar";
  btnEliminar.setAttribute("aria-label", "Eliminar referencia");
  btnEliminar.innerHTML = '<i class="bi bi-trash"></i>';

  tarjeta.append(info, btnEliminar);
  return tarjeta;
}

document.getElementById("formReferencia").addEventListener("submit", (e) => {
  e.preventDefault();
  const nueva = crearReferencia(
    document.getElementById("refNombre").value.trim(),
    document.getElementById("refCargo").value.trim(),
    document.getElementById("refTelefono").value.trim()
  );

  if (document.getElementById("refPrimero").checked) {
    lista.prepend(nueva);                              // insertar al inicio
    // equivalente clásico: lista.insertBefore(nueva, lista.firstElementChild);
  } else {
    lista.appendChild(nueva);                          // insertar al final
  }
  e.target.reset();
  actualizarAviso();
});

// ---------- [ELIMINAR] Delegación de eventos: un listener para todos los botones ----------
lista.addEventListener("click", (e) => {
  const boton = e.target.closest(".eliminar");
  if (!boton) return;
  const tarjeta = boton.closest(".referencia");
  if (confirm("¿Eliminar esta referencia?")) {
    tarjeta.remove();                                  // eliminar elemento
    actualizarAviso();
  }
});

// ---------- [ELIMINAR] Vaciar la lista con removeChild ----------
document.getElementById("btnVaciar").addEventListener("click", () => {
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }
  actualizarAviso();
});

// ---------- [EVENTOS] Teclado: ← y → mueven el carrusel ----------
const carrusel = bootstrap.Carousel.getOrCreateInstance("#carruselTestimonios");
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "ArrowLeft") carrusel.prev();
  if (e.key === "ArrowRight") carrusel.next();
});
