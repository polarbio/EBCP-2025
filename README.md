# EBCP LATAM · Synthetic Biology Knowledge Base / Base de conocimiento de Biología Sintética

🌐 **Español** · [English](#english)

## Español
Materiales abiertos (teoría, notebooks, tareas y gráficos interactivos) del workshop del laboratorio del Dr. Christian Cuba Samaniego. Pensado para quien empieza desde cero. Todo el sitio está disponible en español e inglés (botón **ESP / EN** arriba a la derecha).

**Sitio:** https://polarbio.github.io/EBCP-2025/

### ¿Por dónde empiezo?
1. Abre la **[Guía de inicio](learn.html)**: qué conviene saber, cómo leer el sitio y un glosario con enlaces a cada lecture.
2. Juega en el **[Laboratorio 3D](lab.html)**: mueve el parámetro y mira cómo cambia el modelo.
3. Sigue las *lectures* (LN), *technical notes* (TN) y *tareas* (TA) de `lectures/`.

### Correr el sitio localmente
```bash
git clone https://github.com/polarbio/EBCP-2025.git
cd EBCP-2025
python3 -m http.server 8000   # abre http://localhost:8000
```

## English
Open materials (theory, notebooks, assignments and interactive plots) from Dr. Christian Cuba Samaniego's lab workshop, designed for people starting from scratch. The whole site is available in Spanish and English (**ESP / EN** button, top right).

### Where do I start?
1. Open the **[Start guide](learn.html)**: what helps to know, how to read the site and a glossary linking to each lecture.
2. Play in the **[3D Lab](lab.html)**: move the parameter and watch the model change.
3. Follow the lectures (LN), technical notes (TN) and assignments (TA) in `lectures/`.

### Run the site locally
```bash
git clone https://github.com/polarbio/EBCP-2025.git
cd EBCP-2025
python3 -m http.server 8000   # open http://localhost:8000
```

## Estructura / Structure
```
index.html, learn.html, lab.html, workshop2025.html, about.html
lectures/LN|TN|TA/     contenido por tema / content per topic
static/custom.css      estilos base / base styles
static/kb.css, kb.js   estilos e idioma de páginas nuevas / styles and language for new pages
static/motion.js       animaciones al hacer scroll / scroll animations
static/lecture-kit.js  índice, metadatos y navegación / index, metadata and navigation
static/vendor/         Plotly (incluido localmente / bundled locally)
```

Licencia / License: MIT · [CONTRIBUTING.md](CONTRIBUTING.md)
