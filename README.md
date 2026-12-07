# Seguridad en aplicaciones web

https://andresfelipeoq.github.io/Seguridad-en-aplicaciones-web/

Sitio web educativo e interactivo sobre seguridad en aplicaciones web, organizado en 5 modulos desplegables con 21 temas y 14 laboratorios que se ejecutan en el navegador.

Docente: Ingeniero de Software Andres Felipe Osorio Quintero

Cursos completos en YouTube: https://www.youtube.com/@TecnicosUdeCaldas

## Contenido

1. Introduccion a la seguridad web
2. Vulnerabilidades comunes en aplicaciones web
3. Buenas practicas de desarrollo seguro
4. Seguridad en la transmision y almacenamiento de datos
5. Herramientas y pruebas de seguridad

Cada tema incluye: que es, por que es importante a futuro y un ejemplo. Muchos incluyen un laboratorio interactivo.

## Estructura

```
seguridad-web/
  index.html
  styles.css
  script.js
  README.md
```

## Tecnologias

La pagina fue creada con HTML5, CSS3 y JavaScript puro (vanilla), sin frameworks ni dependencias externas.

### HTML

- Etiquetas semanticas: `header`, `main`, `section`, `article`, `footer`
- Estructura base: `html`, `head`, `body`, `meta`, `title`, `link`, `script`
- Contenido: `h1`, `h3`, `h4`, `h5`, `p`, `ul`, `li`, `strong`, `a`, `table`
- Formularios: `input`, `select`, `textarea`, `label`, `button`
- `canvas` para el fondo animado
- Atributos: `lang`, `viewport`, `aria-expanded`, `aria-controls`, `aria-label`, `rel="noopener"`

### CSS

- Variables personalizadas (`:root` y `var()`) para la paleta gris, azul y blanco
- Selectores de clase, id, atributo, descendiente, hijo directo y pseudoclases (`:hover`, `:focus`)
- Flexbox y CSS Grid (incluida la animacion de despliegue con `grid-template-rows: 0fr` a `1fr`)
- `linear-gradient`, `box-shadow`, `border-radius`, `transition`, `transform`
- `position: fixed` y `position: absolute`
- Funciones `min()` y `clamp()` para diseno fluido
- Media queries: `max-width` y `prefers-reduced-motion`

### JavaScript

- Declaraciones `const` y `let`, modo estricto (`"use strict"`)
- Arreglos y objetos de datos (`MODULES`, `LABS`) que generan el contenido
- Funciones flecha, destructuring, template literals y operador `??`
- Metodos: `forEach`, `map`, `filter`, `reduce`, `Array.from`, `querySelector`, `querySelectorAll`, `createElement`, `classList.toggle`, `setAttribute`
- Eventos: `onclick`, `oninput`, `onchange`, `scroll`, `resize`
- Expresiones regulares para validacion
- Web Crypto API (`crypto.subtle.digest`, `getRandomValues`) para el calculo de SHA-256
- `Clipboard API`, `Canvas 2D` y `requestAnimationFrame`
- `matchMedia`, `Set` y carga diferida de laboratorios

## Caracteristicas

- Modulos tipo acordeon accesibles
- Buscador de temas
- Barra de progreso de lectura y boton para subir
- Diseno responsive para movil, tablet y escritorio
- Respeto a la preferencia de movimiento reducido

## Uso etico

Las herramientas mencionadas (SQLMap, Nmap, Nikto, ZAP, etc.) deben usarse solo en sistemas propios o con autorizacion escrita.

## Autor

Ingeniero de Software Andres Felipe Osorio Quintero
