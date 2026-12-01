/* =========================================================
   Git & GitHub — Guía interactiva
   JavaScript independiente · funciona sin frameworks
   ========================================================= */

// Los ejemplos se ejecutan en tu propia terminal; esta web no ejecuta comandos.
const commands = [
  // 1. Configuración
  { id: "version", category: "setup", type: "git", title: "Ver la versión de Git", description: "Comprueba que Git está instalado y muestra su versión.", command: "git --version", keywords: "instalar comprobar" },
  { id: "config-name", category: "setup", type: "git", title: "Configurar tu nombre", description: "Define el nombre que se mostrará en tus futuros commits.", command: 'git config --global user.name "Tu Nombre"', keywords: "identidad autor usuario" },
  { id: "config-email", category: "setup", type: "git", title: "Configurar tu correo", description: "Define el email asociado a tus commits; usa el correo que prefieras para Git.", command: 'git config --global user.email "tu@email.com"', keywords: "identidad autor email" },
  { id: "config-list", category: "setup", type: "git", title: "Ver la configuración", description: "Muestra las opciones de Git que están configuradas actualmente.", command: "git config --list", keywords: "ajustes preferencias" },
  { id: "default-branch", category: "setup", type: "git", title: "Usar main por defecto", description: "Configura el nombre de la rama inicial de los nuevos repositorios.", command: "git config --global init.defaultBranch main", keywords: "ajustes configuracion rama" },
  { id: "help", category: "setup", type: "git", title: "Consultar la ayuda", description: "Abre el manual de un comando para ver sus opciones.", command: "git help commit", keywords: "manual documentacion opciones" },

  // 2. Repositorios
  { id: "init", category: "repos", type: "git", title: "Crear un repositorio", description: "Inicia Git en la carpeta actual y crea el directorio oculto .git.", command: "git init", keywords: "inicio nuevo proyecto" },
  { id: "clone", category: "repos", type: "git", title: "Clonar un repositorio", description: "Descarga una copia local del proyecto y su historial desde GitHub.", command: "git clone https://github.com/usuario/proyecto.git", keywords: "descargar copiar github" },
  { id: "status", category: "repos", type: "git", title: "Consultar el estado", description: "Muestra los archivos modificados, preparados o pendientes de seguimiento.", command: "git status", keywords: "estado cambios pendientes" },
  { id: "remote-list", category: "repos", type: "git", title: "Ver los repositorios remotos", description: "Muestra los nombres y las URL de los remotos conectados.", command: "git remote -v", keywords: "origen url conexion" },
  { id: "remote-add", category: "repos", type: "git", title: "Vincular GitHub", description: "Añade un remoto llamado origin al repositorio local.", command: "git remote add origin https://github.com/usuario/proyecto.git", keywords: "origin conectar repositorio" },
  { id: "remote-set", category: "repos", type: "git", title: "Cambiar URL del remoto", description: "Actualiza la dirección del repositorio asociado a origin.", command: "git remote set-url origin https://github.com/usuario/nuevo.git", keywords: "repositorio url migrar" },
  { id: "ignore", category: "repos", type: "git", title: "Ver archivos ignorados", description: "Muestra también los archivos ignorados por reglas de .gitignore. Para crear reglas, edita ese archivo.", command: "git status --ignored", keywords: "seguridad secretos no subir node_modules archivo" },

  // 3. Cambios e historial
  { id: "add-all", category: "changes", type: "git", title: "Preparar todos los cambios", description: "Añade los cambios de la carpeta actual y sus subcarpetas al staging.", command: "git add .", keywords: "stage guardar seleccionar archivos" },
  { id: "add-file", category: "changes", type: "git", title: "Preparar un archivo", description: "Añade únicamente el archivo indicado al staging.", command: "git add archivo.txt", keywords: "stage guardar seleccionar" },
  { id: "commit", category: "changes", type: "git", title: "Crear un commit", description: "Guarda una nueva versión con los cambios que preparaste previamente.", command: 'git commit -m "Descripción del cambio"', keywords: "guardar mensaje historial version" },
  { id: "diff", category: "changes", type: "git", title: "Ver cambios sin preparar", description: "Compara tu directorio de trabajo con el área de staging.", command: "git diff", keywords: "comparar diferencia modificaciones" },
  { id: "diff-staged", category: "changes", type: "git", title: "Ver cambios preparados", description: "Muestra exactamente qué diferencias entrarían en el próximo commit.", command: "git diff --staged", keywords: "comparar staging" },
  { id: "log", category: "changes", type: "git", title: "Ver el historial resumido", description: "Muestra los commits en una línea y el gráfico de ramas.", command: "git log --oneline --graph --decorate", keywords: "versiones commits registro" },
  { id: "show", category: "changes", type: "git", title: "Inspeccionar el último commit", description: "Muestra los detalles y diferencias del commit más reciente.", command: "git show HEAD", keywords: "cambios historial commit" },
  { id: "add-p", category: "changes", type: "git", title: "Seleccionar cambios por partes", description: "Permite elegir fragmentos de cambios para preparar un commit más preciso.", command: "git add -p", keywords: "parcial staging seleccionar" },

  // 4. Ramas
  { id: "branch", category: "branches", type: "git", title: "Listar ramas locales", description: "Enseña las ramas del repositorio; el asterisco indica la actual.", command: "git branch", keywords: "listar ver branches" },
  { id: "switch-create", category: "branches", type: "git", title: "Crear y cambiar de rama", description: "Crea una rama nueva y te cambia a ella en un solo paso.", command: "git switch -c nueva-rama", keywords: "branch feature desarrollar" },
  { id: "switch", category: "branches", type: "git", title: "Cambiar de rama", description: "Cambia a la rama principal, siempre que exista en el repositorio.", command: "git switch main", keywords: "volver branch" },
  { id: "merge", category: "branches", type: "git", title: "Fusionar una rama", description: "Desde la rama de destino, integra los cambios de nueva-rama.", command: "git merge nueva-rama", keywords: "fusion merge integrar" },
  { id: "branch-delete", category: "branches", type: "git", title: "Eliminar una rama local", description: "Borra una rama que ya se haya fusionado; Git evita borrarla si no es seguro.", command: "git branch -d nueva-rama", keywords: "quitar borrar branch" },
  { id: "branch-all", category: "branches", type: "git", title: "Ver todas las ramas", description: "Lista las ramas locales y las referencias remotas conocidas.", command: "git branch -a", keywords: "listar remoto" },
  { id: "branch-rename", category: "branches", type: "git", title: "Renombrar la rama actual", description: "Cambia el nombre de la rama en la que estás trabajando por main.", command: "git branch -M main", keywords: "cambiar nombre master" },

  // 5. Sincronización
  { id: "push-first", category: "remote", type: "git", title: "Subir la rama por primera vez", description: "Envía main al remoto y configura el seguimiento de origin/main.", command: "git push -u origin main", keywords: "github compartir publicar subir" },
  { id: "push", category: "remote", type: "git", title: "Subir tus commits", description: "Envía los commits locales al remoto configurado de la rama actual.", command: "git push", keywords: "publicar github enviar" },
  { id: "pull", category: "remote", type: "git", title: "Traer e integrar cambios", description: "Descarga cambios de origin/main y los integra según tu configuración de Git.", command: "git pull origin main", keywords: "actualizar bajar descargar sincronizar" },
  { id: "pull-rebase", category: "remote", type: "git", title: "Actualizar usando rebase", description: "Integra cambios remotos reproduciendo encima tus commits locales; úsalo en tu rama de trabajo.", command: "git pull --rebase origin main", keywords: "sincronizar actualizar historial" },
  { id: "fetch", category: "remote", type: "git", title: "Descargar sin integrar", description: "Actualiza referencias remotas sin cambiar tu rama de trabajo.", command: "git fetch origin", keywords: "descargar consultar sincronizar" },
  { id: "push-branch", category: "remote", type: "git", title: "Publicar una rama nueva", description: "Sube la rama de una función a GitHub y configura su seguimiento.", command: "git push -u origin nueva-rama", keywords: "github pull request publicar" },

  // 6. Recuperación
  { id: "unstage", category: "recovery", type: "git", title: "Quitar archivo del staging", description: "Deja de preparar un archivo sin borrar las modificaciones de tu carpeta.", command: "git restore --staged archivo.txt", keywords: "deshacer add recuperar" },
  { id: "restore", category: "recovery", type: "git", title: "Descartar cambios sin guardar", description: "ATENCIÓN: elimina los cambios locales no preparados de ese archivo. No suele poder deshacerse.", command: "git restore archivo.txt", keywords: "deshacer peligro perder" },
  { id: "revert", category: "recovery", type: "git", title: "Revertir un commit", description: "Crea un nuevo commit que deshace otro sin reescribir el historial publicado.", command: "git revert HASH_DEL_COMMIT", keywords: "deshacer seguro historial" },
  { id: "stash", category: "recovery", type: "git", title: "Guardar trabajo temporalmente", description: "Aparta cambios rastreados para dejar el directorio limpio sin crear un commit.", command: 'git stash push -m "trabajo pendiente"', keywords: "pausa guardar temporal" },
  { id: "stash-pop", category: "recovery", type: "git", title: "Recuperar cambios temporales", description: "Aplica el stash más reciente y, si se completa correctamente, lo retira de la lista.", command: "git stash pop", keywords: "recuperar trabajo" },
  { id: "reflog", category: "recovery", type: "git", title: "Buscar commits recientes", description: "Consulta las posiciones recientes de HEAD para localizar trabajo que parecía perdido.", command: "git reflog", keywords: "recuperar historial" },
  { id: "reset-soft", category: "recovery", type: "git", title: "Deshacer un commit local", description: "Retrocede un commit y conserva sus cambios preparados. Evita reescribir commits ya compartidos.", command: "git reset --soft HEAD~1", keywords: "deshacer commit staging" },

  // 7. GitHub CLI
  { id: "gh-version", category: "github", type: "github", title: "Comprobar GitHub CLI", description: "Muestra la versión de gh, la herramienta opcional para manejar GitHub desde la terminal.", command: "gh --version", keywords: "instalar github cli" },
  { id: "gh-auth", category: "github", type: "github", title: "Iniciar sesión en GitHub", description: "Inicia el proceso interactivo para autenticar GitHub CLI.", command: "gh auth login", keywords: "cuenta login usuario autenticar" },
  { id: "gh-create", category: "github", type: "github", title: "Crear y publicar repositorio", description: "Desde un repositorio local con al menos un commit, crea uno público en GitHub, conecta origin y lo publica.", command: "gh repo create mi-proyecto --public --source=. --remote=origin --push", keywords: "nuevo publicar subir" },
  { id: "gh-repo", category: "github", type: "github", title: "Abrir repositorio en el navegador", description: "Abre la página del repositorio de GitHub asociado al proyecto.", command: "gh repo view --web", keywords: "navegador visitar web" },
  { id: "gh-pr", category: "github", type: "github", title: "Crear un pull request", description: "Abre un PR desde tu rama de trabajo con título y texto basados en los commits.", command: "gh pr create --fill", keywords: "revision fusion colaboracion" },
  { id: "gh-pr-list", category: "github", type: "github", title: "Listar pull requests", description: "Consulta las solicitudes de integración abiertas en el proyecto.", command: "gh pr list", keywords: "revisar solicitudes ramas" },
  { id: "gh-pr-checkout", category: "github", type: "github", title: "Revisar la rama de un PR", description: "Obtiene localmente la rama vinculada al pull request número 42.", command: "gh pr checkout 42", keywords: "review revisar colaboracion" },
  { id: "gh-issue", category: "github", type: "github", title: "Ver las tareas o incidencias", description: "Lista las issues abiertas del repositorio de GitHub.", command: "gh issue list", keywords: "tareas errores problemas" },
  { id: "gh-issue-create", category: "github", type: "github", title: "Crear una incidencia", description: "Abre el asistente de GitHub CLI para crear una issue.", command: "gh issue create", keywords: "tarea bug reportar problema" },
];

const categories = [
  { id: "all", label: "Todos los comandos", icon: "▦" },
  { id: "setup", label: "Configuración", icon: "⚙" },
  { id: "repos", label: "Repositorios", icon: "▣" },
  { id: "changes", label: "Cambios e historial", icon: "⌁" },
  { id: "branches", label: "Ramas y merge", icon: "⑂" },
  { id: "remote", label: "Sincronización", icon: "⇄" },
  { id: "recovery", label: "Deshacer y recuperar", icon: "↶" },
  { id: "github", label: "GitHub CLI", icon: "◈" }
];

const state = { category: "all", scope: "all", search: "", onlyFavorites: false, favorites: loadFavorites() };
const listEl = document.getElementById("commandList");
const categoryEl = document.getElementById("categoryList");
const resultsEl = document.getElementById("resultsCount");
const searchEl = document.getElementById("commandSearch");
const favToggle = document.getElementById("favoritesToggle");
const emptyEl = document.getElementById("emptyState");

function loadFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem("git-guide-favorites") || "[]");
    return new Set(Array.isArray(data) ? data.filter(v => typeof v === "string") : []);
  } catch { return new Set(); }
}
function storeFavorites() {
  try { localStorage.setItem("git-guide-favorites", JSON.stringify([...state.favorites])); } catch { /* La web funciona aunque no haya almacenamiento disponible. */ }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function normalized(value) { return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

function renderCategories() {
  categoryEl.innerHTML = categories.map(cat => {
    const total = cat.id === "all" ? commands.length : commands.filter(item => item.category === cat.id).length;
    const active = state.category === cat.id;
    return `<button type="button" class="category-button${active ? " active" : ""}" data-category="${cat.id}" aria-pressed="${active}">
      <span class="category-icon" aria-hidden="true">${cat.icon}</span><span>${escapeHTML(cat.label)}</span><span class="category-count">${total}</span>
    </button>`;
  }).join("");
}
function matches(command) {
  if (state.category !== "all" && command.category !== state.category) return false;
  if (state.scope !== "all" && command.type !== state.scope) return false;
  if (state.onlyFavorites && !state.favorites.has(command.id)) return false;
  const query = normalized(state.search.trim());
  if (!query) return true;
  const haystack = normalized([command.title, command.command, command.description, command.keywords, command.type, categories.find(cat => cat.id === command.category)?.label || ""].join(" "));
  return query.split(/\s+/).every(part => haystack.includes(part));
}
function renderCommands() {
  const visible = commands.filter(matches);
  resultsEl.textContent = `${visible.length} de ${commands.length} comandos`;
  emptyEl.hidden = visible.length !== 0;
  listEl.hidden = visible.length === 0;
  listEl.innerHTML = visible.map(item => {
    const saved = state.favorites.has(item.id);
    return `<article class="command-card">
      <div class="command-card-top"><span class="command-tag${item.type === "github" ? " github-tag" : ""}">${item.type === "github" ? "GITHUB CLI" : "GIT"}</span>
        <button type="button" class="favorite-star${saved ? " is-favorite" : ""}" data-favorite="${item.id}" aria-label="${saved ? "Quitar de guardados" : "Guardar comando"}: ${escapeHTML(item.title)}" aria-pressed="${saved}" title="${saved ? "Quitar de guardados" : "Guardar comando"}">${saved ? "★" : "☆"}</button></div>
      <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p>
      <div class="code-box"><code>${escapeHTML(item.command)}</code><button type="button" class="copy-button" data-command-copy="${item.id}" aria-label="Copiar comando: ${escapeHTML(item.title)}" title="Copiar al portapapeles">⧉</button></div>
    </article>`;
  }).join("");
  favToggle.classList.toggle("active", state.onlyFavorites);
  favToggle.setAttribute("aria-pressed", String(state.onlyFavorites));
  favToggle.querySelector("span:first-child").textContent = state.onlyFavorites ? "★" : "☆";
}
function setScope(scope) {
  state.scope = scope;
  document.querySelectorAll(".scope-tab").forEach(button => {
    const active = button.dataset.scope === scope;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderCommands();
}
function resetFilters() {
  state.category = "all";
  state.scope = "all";
  state.search = "";
  state.onlyFavorites = false;
  searchEl.value = "";
  renderCategories();
  setScope("all");
}
categoryEl.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderCommands();
});
listEl.addEventListener("click", event => {
  const star = event.target.closest("[data-favorite]");
  if (star) {
    const id = star.dataset.favorite;
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    storeFavorites();
    renderCommands();
    return;
  }
  const copy = event.target.closest("[data-command-copy]");
  if (copy) {
    const item = commands.find(row => row.id === copy.dataset.commandCopy);
    if (item) copyText(item.command, copy);
  }
});
searchEl.addEventListener("input", event => { state.search = event.target.value; renderCommands(); });
favToggle.addEventListener("click", () => { state.onlyFavorites = !state.onlyFavorites; renderCommands(); });
document.getElementById("clearFilters").addEventListener("click", resetFilters);
document.querySelectorAll(".scope-tab").forEach(button => button.addEventListener("click", () => setScope(button.dataset.scope)));

document.addEventListener("keydown", event => {
  const editing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchEl.focus();
    document.getElementById("comandos").scrollIntoView({ behavior: "smooth" });
  } else if (event.key === "/" && !editing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    searchEl.focus();
    document.getElementById("comandos").scrollIntoView({ behavior: "smooth" });
  } else if (event.key === "Escape" && document.activeElement === searchEl) {
    searchEl.value = "";
    state.search = "";
    renderCommands();
    searchEl.blur();
  }
});

// Copiar desde HTTPS, localhost o abriendo index.html directamente (file://).
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2200);
}
async function copyText(value, button) {
  let success = false;
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(value); success = true; } catch { /* Algunos navegadores bloquean copiar desde file://. */ }
  }
  if (!success) {
    const temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.top = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    try { success = document.execCommand("copy"); } catch { success = false; }
    temp.remove();
  }
  if (success) {
    showToast("✓ Comando copiado al portapapeles");
    if (button) {
      const previous = button.textContent;
      button.textContent = "✓";
      button.classList.add("copied");
      setTimeout(() => {
        if (button.isConnected) { button.textContent = previous; button.classList.remove("copied"); }
      }, 1500);
    }
  } else {
    showToast("No se pudo copiar automáticamente. Selecciona el comando para copiarlo.");
  }
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-copy]");
  if (button) copyText(button.dataset.copy, button);
});

// Tema claro/oscuro
const themeToggle = document.getElementById("themeToggle");
try {
  if (localStorage.getItem("git-guide-theme") === "light") document.documentElement.dataset.theme = "light";
} catch { /* Almacenamiento opcional. */ }
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("git-guide-theme", next); } catch { /* opcional */ }
  themeToggle.setAttribute("aria-label", next === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
});

// Menú móvil
const menuButton = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuButton.addEventListener("click", () => {
  const nextOpen = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(nextOpen));
  menuButton.setAttribute("aria-label", nextOpen ? "Cerrar menú" : "Abrir menú");
  mobileNav.hidden = !nextOpen;
});
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
}));

// Mini quiz de tres preguntas
const quizQuestions = [
  { question: "¿Qué comando prepara todos los cambios para el siguiente commit?", options: ["git commit", "git add .", "git push"], answer: 1, explanation: "git add . prepara los cambios. Después, git commit los registra en el historial." },
  { question: "¿Qué hace git push?", options: ["Sube commits al repositorio remoto", "Crea una carpeta nueva", "Descarta los cambios locales"], answer: 0, explanation: "git push publica tus commits locales en el repositorio remoto configurado." },
  { question: "¿Para qué sirve una rama (branch)?", options: ["Para borrar el historial", "Para instalar GitHub", "Para trabajar en una línea de desarrollo separada"], answer: 2, explanation: "Una rama permite desarrollar cambios de forma aislada y luego integrarlos." }
];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");
const quizProgress = document.getElementById("quizProgress");
const quizProgressBar = document.getElementById("quizProgressBar");
function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    quizContent.hidden = true;
    quizResult.hidden = false;
    quizProgress.textContent = "¡Completado!";
    quizProgressBar.style.width = "100%";
    const perfect = quizScore === quizQuestions.length;
    quizResult.innerHTML = `<div class="result-icon">${perfect ? "🏆" : "✨"}</div><h3>${quizScore} de ${quizQuestions.length} respuestas correctas</h3><p>${perfect ? "¡Excelente! Ya conoces las bases. Ahora toca usar los comandos en un proyecto real." : "Vas por buen camino. Revisa las respuestas y vuelve a intentarlo: practicar marca la diferencia."}</p><button class="quiz-next" id="quizRestart" type="button">Volver a practicar ↻</button>`;
    return;
  }
  quizContent.hidden = false;
  quizResult.hidden = true;
  quizAnswered = false;
  quizProgress.textContent = `Pregunta ${quizIndex + 1} de ${quizQuestions.length}`;
  quizProgressBar.style.width = `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
  const question = quizQuestions[quizIndex];
  quizContent.innerHTML = `<h3 class="quiz-question">${escapeHTML(question.question)}</h3><div class="quiz-options">${question.options.map((option, index) => `<button type="button" class="quiz-option" data-option="${index}"><span class="option-letter">${String.fromCharCode(65 + index)}</span>${escapeHTML(option)}</button>`).join("")}</div><div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div><div class="quiz-actions"><button type="button" class="quiz-next" id="quizNext" disabled>${quizIndex === quizQuestions.length - 1 ? "Ver resultados →" : "Siguiente pregunta →"}</button></div>`;
}
quizContent.addEventListener("click", event => {
  const option = event.target.closest("[data-option]");
  if (option && !quizAnswered) {
    quizAnswered = true;
    const selected = Number(option.dataset.option);
    const question = quizQuestions[quizIndex];
    if (selected === question.answer) quizScore += 1;
    quizContent.querySelectorAll(".quiz-option").forEach(button => {
      const index = Number(button.dataset.option);
      button.disabled = true;
      if (index === question.answer) button.classList.add("selected-correct");
      else if (index === selected) button.classList.add("selected-wrong");
    });
    document.getElementById("quizFeedback").innerHTML = `<strong>${selected === question.answer ? "¡Correcto!" : "Casi. La respuesta correcta está marcada."}</strong> ${escapeHTML(question.explanation)}`;
    document.getElementById("quizNext").disabled = false;
    return;
  }
  if (event.target.closest("#quizNext") && quizAnswered) {
    quizIndex += 1;
    renderQuiz();
  }
});
quizResult.addEventListener("click", event => {
  if (event.target.closest("#quizRestart")) {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  }
});

// Render inicial
renderCategories();
renderCommands();
renderQuiz();
document.getElementById("totalCommands").textContent = `${commands.length}+`;
