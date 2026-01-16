¿Qué es?
Sitio web multi-página estático para empresa de servicios. Objetivo: mostrar servicios y capturar leads (formularios). Sin e-commerce ni pagos.
Páginas
PáginaContenido claveHomeHero, propuestas de valor, testimonios, portafolio, flujo de trabajo, CTA, mapaSobre NosotrosHistoria, equipo, valoresServiciosCatálogo con listado visualServicio [x]Página dedicada por cada servicioContactoFormulario, datos, mapaLegalPrivacidad + Términos (2 páginas)
Stack Técnico
Vite (MPA) + HTML + Sass + Bootstrap 5 + Vanilla JS (ES Modules)
Prohibido: React, Vue, Tailwind, jQuery, GSAP, librerías pesadas.
Arquitectura
/src
  ├── index.html + /pages/*.html   (cada página independiente)
  ├── /scss/main.scss              (entrypoint único, importa Bootstrap)
  └── /js/main.js                  (entrypoint, carga módulos condicional)
/public/img/
Efectos UI Requeridos

Scroll animations: IntersectionObserver + CSS transforms
Parallax: requestAnimationFrame (desactivar en móvil si afecta FPS)
Hovers: pseudo-elementos ::before/::after
Carruseles: Bootstrap Carousel (ligero) solo si necesario

Reglas Críticas

Sass: Sobrescribir variables Bootstrap antes de importarlo
Performance: Solo transform/opacity para animaciones, loading="lazy" en imágenes
SEO/A11y: HTML semántico, un <h1> por página, metatags únicos, focus states
Formularios: Validación + honeypot anti-spam + endpoint seguro

Comandos
bashnpm install && npm run dev    # desarrollo
npm run build                 # producción

En resumen: Construir un sitio corporativo moderno, rápido y accesible usando solo HTML/Sass/JS vanilla sobre Vite, con Bootstrap 5 para grid/componentes, animaciones nativas optimizadas, y arquitectura MPA limpia.