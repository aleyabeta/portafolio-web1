/* =========================================================
   experiencia.js — Experiencia laboral
   ========================================================= */

const empleos = [
  { periodo: "2023 – hoy", empresa: "TecnoSoluciones S.A.", cargo: "Full Stack Senior", tecnologias: ["Node.js", "React", "PostgreSQL"] },
  { periodo: "2021 – 2023", empresa: "Agencia Creativa Pixel", cargo: "Front-end", tecnologias: ["HTML", "Bootstrap", "JavaScript"] },
  { periodo: "2019 – 2021", empresa: "Banco Regional", cargo: "Analista Programadora", tecnologias: ["Java", "SQL Server"] },
  { periodo: "2018", empresa: "Municipalidad Central", cargo: "Pasante Soporte TI", tecnologias: ["Windows Server", "Redes"] },
];

// ---------- [CREAR E INSERTAR] Generar las filas de la tabla con createElement ----------
const cuerpoTabla = document.getElementById("cuerpoTabla");

empleos.forEach((empleo) => {
  const fila = document.createElement("tr");          // crear <tr>

  [empleo.periodo, empleo.empresa, empleo.cargo].forEach((dato) => {
    const celda = document.createElement("td");       // crear <td>
    celda.textContent = dato;
    fila.appendChild(celda);                          // insertar <td> en <tr>
  });

  const celdaTec = document.createElement("td");
  empleo.tecnologias.forEach((tec) => {
    const badge = document.createElement("span");
    badge.className = "badge text-bg-primary me-1";
    badge.textContent = tec;
    celdaTec.append(badge);
  });
  fila.append(celdaTec);

  cuerpoTabla.appendChild(fila);                      // insertar <tr> en <tbody>
});

document.getElementById("totalCargos").textContent = empleos.length;

// ---------- [EVENTOS + CLASES] Filtrar filas mientras se escribe (keyup) ----------
document.getElementById("buscador").addEventListener("keyup", (e) => {
  const texto = e.target.value.toLowerCase();
  let visibles = 0;
  cuerpoTabla.querySelectorAll("tr").forEach((fila) => {
    const coincide = fila.textContent.toLowerCase().includes(texto);
    fila.classList.toggle("d-none", !coincide);       // toggle con condición
    if (coincide) visibles++;
  });
  document.getElementById("totalCargos").textContent = visibles;
});

// ---------- [EVENTOS] Delegación: un solo listener para todas las filas ----------
cuerpoTabla.addEventListener("click", (e) => {
  const fila = e.target.closest("tr");
  if (!fila) return;
  cuerpoTabla.querySelectorAll(".fila-resaltada").forEach((f) => f.classList.remove("fila-resaltada"));
  fila.classList.add("fila-resaltada");
});
