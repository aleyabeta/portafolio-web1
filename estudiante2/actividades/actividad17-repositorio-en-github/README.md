# Guía interactiva de Git y GitHub

Sitio web educativo en español con comandos de Git y GitHub CLI, buscador, filtros, favoritos, tema claro/oscuro, botones para copiar y mini cuestionario.

## Cómo usar

1. Descomprime el archivo ZIP.
2. Abre `index.html` con Chrome, Firefox, Edge o tu navegador favorito.
3. ¡Listo! No necesitas instalar Node.js, npm ni configurar un servidor.

También puedes subir la carpeta a un hosting estático (por ejemplo, GitHub Pages). El sitio no utiliza bibliotecas, tipografías ni APIs externas para funcionar. Los enlaces a la documentación oficial sí requieren internet.

## Estructura

```text
guia-git-github/
├── index.html       # Contenido y estructura de la página
├── css/
│   └── styles.css   # Estilos, diseño responsive y temas
├── js/
│   └── app.js       # Catálogo de comandos e interacciones
└── README.md        # Estas instrucciones
```

## Personalización

- **Contenido:** edita las secciones en `index.html`.
- **Colores y diseño:** edita las variables CSS al inicio de `css/styles.css`.
- **Comandos:** añade o cambia objetos en el arreglo `commands` de `js/app.js`.
- **Categorías:** modifica el arreglo `categories` en `js/app.js` y conserva el `category` correspondiente en cada comando.

## Funciones interactivas

- Filtrar por categoría y por Git/GitHub CLI.
- Buscar por comando o explicación. Atajo `Ctrl + K` o `/`.
- Marcar comandos favoritos (se guardan en el navegador cuando hay almacenamiento local disponible).
- Copiar comandos con un clic; incluye método alternativo para páginas abiertas como archivo local.
- Alternar entre temas claro y oscuro.
- Responder un mini quiz de 3 preguntas.
- Diseño adaptado a computadora, tablet y teléfono.

## Nota importante

Los comandos solo se muestran o copian: el sitio **no ejecuta comandos**. Reemplaza los valores de ejemplo por los de tu proyecto antes de pegarlos en la terminal. Para usar los comandos `gh` instala GitHub CLI por separado: https://cli.github.com/

Documentación oficial: https://git-scm.com/docs y https://docs.github.com/es
