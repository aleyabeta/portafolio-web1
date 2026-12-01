/* =========================================================
   index.js — Datos personales, fotografía y contacto
   ========================================================= */

// ---------- [CONTENIDO] Saludo según la hora con textContent ----------
const hora = new Date().getHours();
const saludo = document.getElementById("saludo");
if (hora < 12) saludo.textContent = "¡Buenos días! 👋";
else if (hora < 19) saludo.textContent = "¡Buenas tardes! 👋";
else saludo.textContent = "¡Buenas noches! 👋";

// ---------- [ATRIBUTOS] Leer data-nacimiento y calcular la edad ----------
const celdaEdad = document.getElementById("edad");
const nacimiento = new Date(celdaEdad.dataset.nacimiento);   // equivale a getAttribute("data-nacimiento")
const edad = Math.floor((Date.now() - nacimiento) / (365.25 * 24 * 60 * 60 * 1000));
celdaEdad.textContent = edad + " años";

// ---------- [ATRIBUTOS] Construir el href mailto: con setAttribute ----------
const enlaceCorreo = document.getElementById("enlaceCorreo");
enlaceCorreo.setAttribute("href", "mailto:" + enlaceCorreo.textContent);
enlaceCorreo.setAttribute("title", "Escribir a " + enlaceCorreo.textContent);

// ---------- [EVENTOS forma 1] Función llamada desde onclick="" en el HTML ----------
function copiarCorreo() {
  navigator.clipboard?.writeText(enlaceCorreo.textContent);
  const aviso = document.getElementById("avisoCopiado");
  aviso.classList.remove("d-none");                       // quitar clase → se muestra
  setTimeout(() => aviso.classList.add("d-none"), 2000);  // agregar clase → se oculta
}

// ---------- [EVENTOS + CLASES] mouseover / mouseout sobre la fotografía ----------
const foto = document.getElementById("fotoPerfil");
foto.addEventListener("mouseover", () => foto.classList.add("ampliada"));
foto.addEventListener("mouseout", () => foto.classList.remove("ampliada"));

// ---------- [EVENTOS] input: contador de caracteres en vivo ----------
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
mensaje.addEventListener("input", () => {
  contador.textContent = mensaje.value.length;
  // [ESTILOS] el contador se pone rojo cerca del límite
  contador.style.color = mensaje.value.length > 180 ? "red" : "";
});

// ---------- [EVENTOS] submit del formulario + validación con clases ----------
const form = document.getElementById("formContacto");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();                 // evita recargar la página
  let valido = true;

  form.querySelectorAll("input, textarea").forEach((campo) => {
    if (!campo.checkValidity()) {
      campo.classList.add("is-invalid");
      campo.classList.remove("is-valid");
      valido = false;
    } else {
      campo.classList.replace("is-invalid", "is-valid") || campo.classList.add("is-valid");
    }
  });

  if (valido) {
    const nombre = document.getElementById("nombre").value;
    respuesta.innerHTML = `<i class="bi bi-check-circle"></i> Gracias, <strong>${nombre.replace(/</g, "&lt;")}</strong>. Te responderé pronto.`;
    respuesta.style.color = "green";
    form.reset();
    contador.textContent = "0";
    form.querySelectorAll(".is-valid").forEach((c) => c.classList.remove("is-valid"));
  } else {
    respuesta.textContent = "Por favor completa todos los campos correctamente.";
    respuesta.style.color = "crimson";
  }
});
