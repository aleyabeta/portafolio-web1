/* =========================================================
   perfil.js — Perfil profesional
   ========================================================= */

// ---------- [ESTILOS + ATRIBUTOS] Animar las barras con element.style ----------
const barras = document.querySelectorAll(".barra-habilidad");
window.addEventListener("load", () => {
  barras.forEach((barra) => {
    const nivel = barra.getAttribute("data-nivel");      // consultar atributo
    barra.style.width = nivel + "%";                      // modificar estilo en línea
    barra.textContent = nivel + "%";                      // cambiar contenido
    barra.setAttribute("aria-valuenow", nivel);           // modificar atributo
  });
});

// ---------- [ESTILOS] Cambiar el tamaño de fuente con una variable CSS ----------
let tamanio = 16;
function aplicarTamanio() {
  document.documentElement.style.setProperty("--tam-fuente", tamanio + "px");
}
// [EVENTOS forma 2] propiedad onclick
document.getElementById("btnMas").onclick = () => { if (tamanio < 22) { tamanio += 2; aplicarTamanio(); } };
document.getElementById("btnMenos").onclick = () => { if (tamanio > 12) { tamanio -= 2; aplicarTamanio(); } };
document.getElementById("btnNormal").onclick = () => { tamanio = 16; aplicarTamanio(); };

// ---------- [CONTENIDO + ESTILOS] Botón "Leer más / Leer menos" ----------
const btnLeerMas = document.getElementById("btnLeerMas");
const textoExtra = document.getElementById("textoExtra");

btnLeerMas.addEventListener("click", () => {
  const visible = textoExtra.style.display === "block";
  textoExtra.style.display = visible ? "none" : "block";
  btnLeerMas.textContent = visible ? "Leer más" : "Leer menos";
});

// ---------- [CLASES + EVENTOS] Resaltar una herramienta al hacer clic ----------
document.getElementById("etiquetas").addEventListener("click", (e) => {
  if (e.target.classList.contains("badge")) {
    e.target.classList.toggle("text-bg-secondary");
    e.target.classList.toggle("text-bg-warning");
  }
});
