# Cómo contribuir / How to contribute

## Regla principal / Main rule
**Todo texto visible debe existir en español e inglés.** / **Every visible text must exist in both Spanish and English.**
- HTML: `data-es="..." data-en="..."`.
- JS: objetos `{es:'...', en:'...'}` (ver `T()` en `lab.html`).
- Ecuaciones con texto dentro de `\text{}`: duplica el bloque con las clases `math-block only-es` y `math-block only-en`. / Equations with text inside `\text{}`: duplicate the block with classes `math-block only-es` and `math-block only-en`.
- Nombres propios, citas bibliográficas y términos técnicos pueden quedar iguales. / Proper names, citations and technical terms may stay the same.

## Agregar un modelo al Laboratorio 3D / Add a model to the 3D Lab
En `lab.html`, cada modelo es una función que recibe el valor del deslizador y devuelve `{data, layout}` de Plotly (`hill`, `rep`, `toggle`). / In `lab.html`, each model is a function that takes the slider value and returns Plotly `{data, layout}`.
1. Escribe `function mimodelo(p){ ... }`. / Write `function mymodel(p){ ... }`.
2. Regístralo en el objeto `M` (`min`, `max`, `step`, `val`, textos bilingües, ecuación). / Register it in object `M` (min, max, step, val, bilingual texts, equation).
3. Aparece como pestaña. Para enlazarlo desde una lecture, agrega `lab:'mimodelo'` en `static/lecture-kit.js`. / It appears as a tab. To link it from a lecture, add `lab:'mymodel'` in `static/lecture-kit.js`.

## Glosario / Glossary
Edita `GL` y `NM` (nombres ES/EN) al final de `learn.html`. / Edit `GL` and `NM` (ES/EN names) at the bottom of `learn.html`.

## Metadatos de una lecture / Lecture metadata
Tiempo, prerrequisito y orden viven en `static/lecture-kit.js` (`M`, `ORDER`). / Time, prerequisite and order live in `static/lecture-kit.js`.

## Antes de abrir un PR / Before opening a PR
- Prueba con `python3 -m http.server` en ambos idiomas. / Test with `python3 -m http.server` in both languages.
- No uses polyfill.io. MathJax 3 desde jsDelivr. / Do not use polyfill.io. MathJax 3 from jsDelivr.
