/**
 * Datos del portafolio personal de Geovani Misael Hernández
 * Edita este archivo para actualizar tu perfil, secciones, textos o enlaces.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Geovani Misael Hernández",
    portrait: "static/img/profile.jpg",
    siteNav: [
      { id: "inicio", label: "Inicio", type: "page" },
      { id: "contacto", label: "Acerca y Contacto", type: "page" },
      { label: "Blog", url: "https://rzyo7.blogspot.com/", type: "external" }
    ],
    ledgerRows: [
      {
        label: "Pasionistas",
        value: "<a href=\"https://www.pasionistasreg.com/profesos-temporales\" target=\"_blank\" rel=\"noopener\">Congregación de la Pasión · Provincia de Cristo Rey</a> <span class=\"status-tag\">(profeso temporal)</span>",
        primary: true
      },
      {
        label: "Instituto Bonó",
        value: "Filosofía · República Dominicana <span class=\"status-tag\">(2024–)</span>",
        primary: true
      },
      {
        label: "UNAM",
        value: "Bibliotecología y Estudios de la Información <span class=\"status-tag\">(2020–2022)</span>",
        primary: true
      },
      {
        label: "Intereses",
        value: "Filosofía, fenomenología y hermenéutica &nbsp;·&nbsp; Espiritualidad pasionista &nbsp;·&nbsp; Organización de la información &nbsp;·&nbsp; Humanidades digitales e IA abierta",
        primary: false
      },
      {
        label: "Licencia",
        value: "<a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.es\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a> (trabajos académicos y ensayos) &nbsp;·&nbsp; Poesía y escritura literaria: © Todos los derechos reservados",
        primary: false
      }
    ],
    bioParagraphs: [
      "Hermano religioso de la <strong>Congregación de la Pasión (Misioneros Pasionistas, Provincia de Cristo Rey)</strong> y estudiante de Filosofía en el <strong>Instituto Superior Pedro Francisco Bonó</strong> (República Dominicana), con formación previa en Bibliotecología y Estudios de la Información en la <strong>Universidad Nacional Autónoma de México (UNAM)</strong>. En este espacio reúno proyectos digitales, crónicas comunitarias, trabajos académicos, ensayos sobre filosofía e información, y textos de escritura personal."
    ],
    featuredLines: [
      "Archivo completo y entradas originales en <a href=\"https://rzyo7.blogspot.com/\" target=\"_blank\" rel=\"noopener\"><strong>Cuaderno de Geovani Misael Hernández (rzyo7.blogspot.com) ↗</strong></a>."
    ],
    contactLine: "Para contacto, colaboraciones o consultas, escríbeme a <a href=\"mailto:geovanihernandez@proton.me\">geovanihernandez@proton.me</a> o visita la sección <a href=\"#contacto\" data-page-nav=\"contacto\">Acerca y Contacto</a>."
  },

  sections: [
    {
      id: "proyectos",
      num: "01",
      title: "Proyectos",
      shortLabel: "Proyectos",
      unitSingular: "proyecto",
      unitPlural: "proyectos",
      columns: ["Proyecto y enlaces", "Tipo", "Plataforma"],
      items: [
        {
          id: "P7",
          title: "Sin medida · Meditación numérica 3D",
          badges: ["3D · Three.js", "PWA · Android APK", "GPL-3.0"],
          context: "PWA 3D y app Android nativa · Meditación contemplativa (asistida por IA)",
          venue: "<strong>GitHub Pages · Android</strong> · v1.0.0",
          drawerLabel: "Descripción",
          abstract: "Aplicación hermana de la Colección Pasionista (PWA 100 % offline y APK Android firmada con Capacitor 7, R8, continuidad en segundo plano y widget transparente adaptable 1×1/2×2/2×3, 2.2 MB) dedicada a la meditación numérica contemplativa en diálogo entre la imagen de la gota en el océano (San Pablo de la Cruz) y la medición simbólica del santuario (Apocalipsis). Articula un díptico 3D deslizable 1:1 en Three.js con compositor WebGL HDR unificado (0 % GPU en la escena oculta): una hoja botánica con física GLSL de gotas cayendo al océano nocturno y los pies anatómicos del Crucificado en alabastro (MakeHuman CC0) sobre un cáliz dorado y altar románico. Incluye motor de audio híbrido Opus (57 KB offline) con convolución dual Océano/Capilla, crossfade estéreo 1:1 y armonía generativa en Re Dórico, motor de cadencias orgánicas (Orgánico, Latido HRV, Aquietamiento, Constante y Al toque), conteo Océano (∞) o número libre, interfaz modular en 3 niveles y temas Vigilia, Breviario y Marfil.",
          tags: ["Three.js", "WebGL", "GLSL", "audio generativo", "PWA", "Android APK", "widget", "espiritualidad pasionista", "desarrollo asistido por IA"],
          links: [
            {
              label: "Abrir aplicación 3D",
              url: "https://gmhh801.github.io/sin-medida/"
            },
            {
              label: "Descargar APK (Android)",
              url: "https://github.com/gmhh801/sin-medida/releases/download/v1.0.0/Sin-Medida-3D-v1.0.0.apk"
            },
            {
              label: "Repositorio en GitHub",
              url: "https://github.com/gmhh801/sin-medida"
            },
            {
              label: "DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25885853"
            }
          ]
        },
        {
          id: "P6",
          title: "Cinco Llagas · Contemplación 3D",
          badges: ["3D · Three.js", "PWA · Android APK", "GPL-3.0"],
          context: "PWA 3D y app Android nativa · Contemplación pasionista (asistida por IA)",
          venue: "<strong>GitHub Pages · Android</strong> · v1.2.0",
          drawerLabel: "Descripción",
          abstract: "Aplicación hermana del Devocionario Pasionista (PWA 100 % offline y APK Android firmada con Capacitor 7, R8, reproducción en segundo plano y 3 widgets nativos, 5.1 MB) dedicada a profundizar en la Corona de las Cinco Llagas de la Congregación de la Pasión. Integra un escaneo fotogramétrico histórico del Crucifijo italiano barroco en palisandro y madera de boj (The Hunt Museum, CC BY 4.0, optimizado con WebP 2K y Draco offline) calibrado al milímetro con interfaz modular en 3 niveles (Esencial sin texto por defecto con anillo de 5 Glorias, exploración libre 360° y reinicio protegido, Oración y Profundo), cámara cinematográfica sincronizada con audio neuronal Opus y aviso inteligente de volumen multimedia, servicio nativo de reproducción con pantalla apagada, 3 widgets de escritorio (Contemplación 4×2, Cinco Símbolos en vivo y detalle pictórico del Cristo crucificado de Diego Velázquez), respuesta háptica nativa, silencio contemplativo configurable, atmósferas Web Audio locales, giroscopio contemplativo, signo litúrgico de sangre en viernes y Hora Nona (y sangre y agua en el Costado), reinicio inteligente cada 24 h, profundización bíblica y sentencias de San Pablo de la Cruz, calibrador X/Y y sección de créditos.",
          tags: ["Three.js", "WebGL", "patrimonio 3D", "PWA", "Android APK", "widgets", "espiritualidad pasionista", "desarrollo asistido por IA"],
          links: [
            {
              label: "Abrir aplicación 3D",
              url: "https://gmhh801.github.io/cinco-llagas/"
            },
            {
              label: "Descargar APK (Android)",
              url: "https://github.com/gmhh801/cinco-llagas/releases/download/v1.2.0/Cinco-Llagas-3D-v1.2.0.apk"
            },
            {
              label: "Repositorio en GitHub",
              url: "https://github.com/gmhh801/cinco-llagas"
            },
            {
              label: "DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25745487"
            }
          ]
        },
        {
          id: "P5",
          title: "Tēzcatl Hermenéutico",
          badges: ["Agent Skill", "CC BY-SA 4.0 · MIT"],
          context: "Skill (SKILL.md) y metodología abierta de trabajo intelectual con IA",
          venue: "<strong>GitHub · Zenodo</strong> · v0.1.1",
          drawerLabel: "Descripción",
          abstract: "Skill compatible con agentes de IA (SKILL.md) y metodología abierta de trabajo intelectual inspirada en el tlamatini náhuatl (tēzcatl necoc xapo, «espejo horadado, pulido por ambos lados»), los valores de Programming Historian y el Instructivo de uso de IA del Instituto Superior Pedro Francisco Bonó. Articula semilla orgánica en audio con huellas SHA-256, auditoría directa de fuentes primarias contra alucinaciones bibliográficas, un espejo dialógico de dos caras (choque crítico socrático y reconstrucción hermenéutica de meta-preguntas), scripts en Bash y Python/PangoCairo para hojas imprimibles y trazabilidad transparente en Markdown y Git.",
          tags: ["Agent Skill", "humanidades digitales", "hermenéutica", "filosofía náhuatl", "metodología abierta", "integridad académica"],
          links: [
            {
              label: "Repositorio en GitHub",
              url: "https://github.com/gmhh801/tezcatl-hermeneutico"
            },
            {
              label: "DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25742779"
            }
          ]
        },
        {
          id: "P4",
          title: "Devocionario Pasionista · Memoria de la Pasión",
          badges: ["PWA · Offline", "Android APK", "GPL-3.0"],
          context: "PWA y app Android nativa · Edición digital y audio (asistida por IA)",
          venue: "<strong>GitHub Pages · Android</strong> · v0.5.0",
          drawerLabel: "Descripción",
          abstract: "Aplicación web progresiva (PWA) y app nativa para Android (APK firmada con Capacitor 7, ~17 MB) 100 % offline y sin dependencias externas, creada con desarrollo asistido por IA para la oración personal y comunitaria en la espiritualidad pasionista. Incluye cortina inicial en video offline del Signo Pasionista, entrada directa diaria a la oración recomendada, widget circular monoaguja con mosaicos bizantinos del Reloj de la Pasión, widget adaptativo 4×1/4×2 de Portada del día, reproductor persistente de audio neuronal Opus con pausa automática en silencio, controles en pantalla de bloqueo y háptica nativa en cuentas, fondos sonoros locales para las 9 devociones tradicionales, 28 sentencias de San Pablo de la Cruz, el Diario Espiritual completo (1720–1721), 15 Santos y Beatos Pasionistas, cuaderno privado de intenciones, configuración modular, diseño fluido con física de resortes y accesibilidad WCAG AA. Código libre GPL-3.0; textos e imágenes acreditados a sus fuentes.",
          tags: ["PWA", "Android APK", "widgets", "offline", "audio neuronal", "espiritualidad pasionista", "desarrollo asistido por IA"],
          links: [
            {
              label: "Abrir devocionario",
              url: "https://gmhh801.github.io/devocionario-pasionista/"
            },
            {
              label: "Descargar APK (Android)",
              url: "https://github.com/gmhh801/devocionario-pasionista/releases/download/v0.5.0/Devocionario-Pasionista-v0.5.0.apk"
            },
            {
              label: "Repositorio en GitHub",
              url: "https://github.com/gmhh801/devocionario-pasionista"
            },
            {
              label: "DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25699651"
            }
          ]
        },
        {
          id: "P0",
          title: "Ollin Desktop",
          badges: ["GPL-3.0"],
          context: "Software de escritorio · Rust (asistido por IA)",
          venue: "<strong>GitHub</strong> · v0.2.0",
          drawerLabel: "Descripción",
          abstract: "Inspirado en el Nahui Ollin («Cuatro Movimiento»), Ollin Desktop es una aplicación ultra-liviana en Rust nativo (winit + softbuffer + cosmic-text) de barras flotantes para el escritorio, concebida y desarrollada con asistencia de inteligencia artificial. Además de RSS y archivos de texto locales, incluye 8 presets cíclicos (en su mayoría 100 % offline): Tonalpohualli y Xiuhpohualli, astronomía en tiempo real, Liturgia de las Horas sincronizada en español/latín/griego, Evangelio del día, Santoral, calendario Hebreo, calendario Islámico (Hijri/Salat) y efemérides de la ONU.",
          tags: ["Rust", "desarrollo asistido por IA", "software libre", "calendarios", "liturgia"],
          links: [
            {
              label: "Repositorio en GitHub",
              url: "https://github.com/gmhh801/ollin-desktop"
            },
            {
              label: "DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25675986"
            }
          ]
        },
        {
          id: "P1",
          title: "Diario Espiritual — San Pablo de la Cruz",
          context: "Edición digital y archivo navegable",
          venue: "<strong>Google Sites</strong>",
          drawerLabel: "Descripción",
          abstract: "Edición digital en línea del Diario Espiritual escrito por San Pablo de la Cruz durante su retiro de cuarenta días en la sacristía de San Carlos de Castellazzo (del 23 de noviembre de 1720 al 1 de enero de 1721). Organiza la introducción histórica y cada jornada del diario en una lectura web estructurada por fechas.",
          tags: ["edición digital", "archivo", "espiritualidad", "texto histórico"],
          links: [
            {
              label: "Visitar sitio",
              url: "https://sites.google.com/view/diario-espiritual-pablo-cruz/p%C3%A1gina-principal"
            }
          ]
        },
        {
          id: "P2",
          title: "Diario Espiritual de San Pablo de la Cruz (Audiolibro)",
          badges: ["En curso"],
          context: "Audiolibro / Lectura en voz alta",
          venue: "<strong>YouTube</strong> · 2025 – presente",
          drawerLabel: "Descripción",
          abstract: "Lectura en voz alta del Diario Espiritual de San Pablo de la Cruz (1720–1721) en formato de audiolibro en curso, acompañando en audio la edición digital del texto.",
          tags: ["audiolibro", "lectura", "espiritualidad", "San Pablo de la Cruz"],
          links: [
            {
              label: "Escuchar en YouTube",
              url: "https://www.youtube.com/playlist?list=PLO_b17Lz9WNX4iBfwTQqtppJCFzmbK4Da"
            }
          ]
        },
        {
          id: "P3",
          title: "Ejercicios de Catalogación I (RCAA2 y MARC 21)",
          context: "Catálogo de prácticas · FFyL, UNAM",
          venue: "<strong>Google Sites</strong>",
          drawerLabel: "Descripción",
          abstract: "Recopilación web de ejercicios prácticos de catalogación descriptiva elaborados para la materia de Catalogación I en el Colegio de Bibliotecología de la Facultad de Filosofía y Letras (UNAM). Incluye series de ejercicios aplicados con las Reglas de Catalogación Angloamericanas (RCAA2) y el formato MARC 21.",
          tags: ["catalogación", "RCAA2", "MARC 21", "UNAM"],
          links: [
            {
              label: "Visitar sitio",
              url: "https://sites.google.com/view/ejercicios-de-catalogacion-uno/p%C3%A1gina-principal"
            }
          ]
        }
      ]
    },
    {
      id: "bibliotecologia",
      num: "02",
      title: "Bibliotecología y Servicios de Información",
      shortLabel: "Bibliotecología",
      columns: ["Título y materiales", "Contexto / Materia", "Institución / Año"],
      items: [
        {
          id: "B1",
          title: "Elementos para el diseño de servicios bibliotecarios y de información: biblioteca especializada",
          context: "Servicios bibliotecarios y de información",
          venue: "<strong>UNAM</strong> · Jun 2022",
          drawerLabel: "Resumen",
          abstract: "Trabajo final dedicado al diseño de servicios en bibliotecas especializadas. Parte de una aproximación conceptual, tipología y descripción de los servicios bibliotecarios y de información, para después analizar las características particulares de la biblioteca especializada y proponer una síntesis aplicada a su diseño.",
          tags: ["bibliotecas", "diseño", "servicios", "información"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2022/06/elementos-para-el-diseno-de-servicios.html"
            }
          ]
        },
        {
          id: "B2",
          title: "El concepto de información: una perspectiva desde el colegio",
          context: "Métodos de investigación cualitativos",
          venue: "<strong>UNAM</strong> · Jun 2022",
          drawerLabel: "Resumen",
          abstract: "Proyecto final que revisa distintas aproximaciones teóricas al concepto de información y plantea reflexiones propias desde la perspectiva disciplinar de la bibliotecología y el colegio.",
          tags: ["bibliotecología", "definición", "información"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2022/06/el-concepto-de-informacion-una.html"
            }
          ]
        },
        {
          id: "B3",
          title: "Servicio de Referencia Digital: Propuesta para la Biblioteca de las Revoluciones de México",
          context: "Consulta 2",
          venue: "<strong>UNAM</strong> · May 2022",
          drawerLabel: "Resumen",
          abstract: "Propuesta de implementación de un servicio de referencia digital diseñada para la Biblioteca de las Revoluciones de México. Describe los fundamentos del servicio de referencia, analiza el perfil y necesidades de dicha biblioteca y evalúa distintas alternativas tecnológicas para proponer una herramienta pertinente.",
          tags: ["referencia", "digital", "biblioteca", "México"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2022/05/servicio-de-referencia-digital.html"
            }
          ]
        }
      ]
    },
    {
      id: "ensayos",
      num: "03",
      title: "Ensayos, Filosofía y Divulgación",
      shortLabel: "Ensayos y Divulgación",
      columns: ["Título y materiales", "Tema / Enfoque", "Fecha"],
      items: [
        {
          id: "E0",
          title: "La enfermedad en los Taínos: ¿una alternativa terapéutica en el contexto dominicano?",
          context: "Fenomenología, historia y salud",
          venue: "Dic 2026",
          drawerLabel: "Resumen",
          abstract: "Ensayo que articula la noción de razón razonable (Villoro), historia acumulada (Bourdieu) y la fenomenología de la enfermedad vivida (Heidegger, Illness) para acercarse a la cosmogonía taína y la labor de los behíques a partir de Fray Ramón Pané y Pedro Mártir de Anglería, contrastándolas con el enfoque biomédico moderno en el contexto dominicano.",
          tags: ["taínos", "fenomenología", "filosofía", "República Dominicana"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2026/12/la-enfermedad-en-los-tainos-una.html"
            },
            {
              label: "PDF · DOI (Zenodo)",
              url: "https://doi.org/10.5281/zenodo.25675522"
            }
          ]
        },
        {
          id: "E1",
          title: "Hasta aquí la razón",
          context: "Reflexión filosófica y espiritual",
          venue: "Jun 2025",
          drawerLabel: "Fragmento",
          abstract: "Lectura reflexiva a partir del diario de San Pablo de la Cruz (1720) y de la noción heideggeriana de «la voz del silencio del ser», en torno a la melancolía interior, la salida de la mundanidad y la experiencia que da origen a una vocación.",
          tags: ["filosofía", "reflexión"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2025/06/la-idea-de-dios-dios.html"
            }
          ]
        },
        {
          id: "E2",
          title: "Las personas con menos educación se encuentran en mayor desventaja ante el daño que puede derivarse del uso del Internet",
          context: "Reseña / Brecha digital",
          venue: "Jun 2022",
          drawerLabel: "Resumen",
          abstract: "Síntesis y comentario del estudio publicado en The Information Society (Scheerder, van Deursen y van Dijk, 2019), que muestra cómo, más allá de los beneficios habituales del acceso a Internet, las personas con menor nivel educativo quedan en mayor desventaja frente a las consecuencias negativas derivadas de su uso.",
          tags: ["internet", "educación", "desventaja", "estudio"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2022/06/las-personas-con-menos-educacion-se.html"
            }
          ]
        },
        {
          id: "E3",
          title: "Organización",
          context: "Orden, caos y significado",
          venue: "Feb 2021",
          drawerLabel: "Fragmento",
          abstract: "Ordenamos para obtener un significado; así las letras pueden tener varios tipos de ordenamiento: desde el más estricto, con sus reglas de sintaxis y gramática, hasta el total desorden. Todo orden nos dice algo: una forma o un caos. Nuestros argumentos ordenados forman libros, y los libros ordenados forman bibliotecas.",
          tags: ["organización", "caos", "bibliotecas"],
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2021/02/organizacion.html"
            }
          ]
        }
      ]
    },
    {
      id: "cronicas",
      num: "04",
      title: "Crónicas y Noticias Provinciales",
      shortLabel: "Crónicas y Noticias",
      unitSingular: "publicación",
      unitPlural: "publicaciones",
      columns: ["Título y enlace", "Participación", "Medio / Fecha"],
      items: [
        {
          id: "C1",
          title: "Jubileo de la Vida Consagrada",
          context: "Crónica (en coautoría)",
          venue: "<strong>Pasionistas · Prov. Cristo Rey</strong>",
          drawerLabel: "Resumen",
          abstract: "Crónica cofirmada junto con el Coh. Braulio Manuel Rodríguez González sobre la vivencia comunitaria del Jubileo de la Vida Consagrada y la renovación de la misión desde el carisma de la Pasión.",
          tags: ["vida consagrada", "jubileo", "crónica"],
          links: [
            {
              label: "Leer crónica",
              url: "https://www.pasionistasreg.com/jubileo-vida-consagrada"
            }
          ]
        },
        {
          id: "C2",
          title: "60.º Aniversario del Colegio San Gabriel de la Dolorosa",
          context: "Crónica (autoría)",
          venue: "<strong>Pasionistas · Prov. Cristo Rey</strong>",
          drawerLabel: "Resumen",
          abstract: "Crónica conmemorativa firmada por el Coh. Geovani Misael Hernández Hernández con motivo del 60.º aniversario del Colegio San Gabriel de la Dolorosa y su legado educativo desde el carisma pasionista.",
          tags: ["educación", "carisma pasionista", "crónica"],
          links: [
            {
              label: "Leer crónica",
              url: "https://www.pasionistasreg.com/aniversario-colegio-san-gabriel"
            }
          ]
        },
        {
          id: "C3",
          title: "Toma de posesión canónica — Parroquia Nuestra Señora de la Paz",
          context: "Noticia provincial (mención)",
          venue: "<strong>Pasionistas · Prov. Cristo Rey</strong> · Jul 2025",
          drawerLabel: "Resumen",
          abstract: "Nota institucional sobre la toma de posesión canónica en República Dominicana, con presencia de los padres y hermanos pasionistas en formación filosófica de la Provincia de Cristo Rey.",
          tags: ["República Dominicana", "comunidad", "noticia"],
          links: [
            {
              label: "Ver noticia",
              url: "https://www.pasionistasreg.com/toma-de-posesi%C3%B3n"
            }
          ]
        },
        {
          id: "C4",
          title: "Jornada Vocacional en La Peña, San Francisco de Macorís",
          context: "Crónica y acompañamiento vocacional",
          venue: "<strong>Pasionistas · Prov. Cristo Rey</strong> · Mar 2025",
          drawerLabel: "Resumen",
          abstract: "Crónica de la Jornada Vocacional celebrada del 4 al 6 de marzo de 2025 en la comunidad Pasionista de San Pablo de la Cruz (La Peña, San Francisco de Macorís, RD), compartiendo vida, fe y carisma pasionista con jóvenes.",
          tags: ["pastoral vocacional", "República Dominicana", "crónica"],
          links: [
            {
              label: "Leer crónica",
              url: "https://www.pasionistasreg.com/jornada-vocacional-dominicana"
            }
          ]
        }
      ]
    },
    {
      id: "escritura",
      num: "05",
      title: "Escritura y Poesía",
      shortLabel: "Escritura y Poesía",
      note: "© Geovani Misael Hernández — Todos los derechos reservados. Los textos de poesía y escritura literaria quedan excluidos de la licencia Creative Commons.",
      columns: ["Título y materiales", "Forma", "Fecha"],
      items: [
        {
          id: "L1",
          title: "Confortado",
          context: "Poesía",
          venue: "Nov 2026",
          drawerLabel: "Fragmento",
          isVerse: true,
          abstract: "Jesús levanto la mirada,\ny observó al panteón,\nya in sihuatl, y al varón.\nY el aire no era suficiente,\nno ya para una palabra,\nni para una oración.",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2026/11/consummatum-est.html"
            }
          ]
        },
        {
          id: "L2",
          title: "Lotería",
          context: "Poesía",
          venue: "Nov 2026",
          drawerLabel: "Fragmento",
          isVerse: true,
          abstract: "Ojos dulces,\n¿qué tejerás?\nBoca de hielo,\nruido blanco.\nEl calor del terror,\nel amarillo de tu incienso.",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2026/11/loteria.html"
            }
          ]
        },
        {
          id: "L3",
          title: "La carta de Casandra",
          context: "Poesía",
          venue: "Oct 2026",
          drawerLabel: "Fragmento",
          isVerse: true,
          abstract: "Si Casandra hubiera escrito\nno habría tanta calumnia.\nSi eligiera el símbolo,\n¿igual su don sería un peligro?",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2026/10/la-carta-de-casandra.html"
            }
          ]
        },
        {
          id: "L4",
          title: "Mis vocales se desproman",
          context: "Prosa / Diálogo",
          venue: "Dic 2025",
          drawerLabel: "Fragmento",
          isVerse: true,
          abstract: "Si escribo sobre tu muerte\nletra, sílaba y juicio\nTe doy la pistola, te presto mis sentidos\ny lo que se conoce como identidad.",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2025/12/ya-ahora-un-orgasmo-ya-ahora-en-un.html"
            }
          ]
        },
        {
          id: "L5",
          title: "Tu también buscas sobrevivir",
          context: "Poesía",
          venue: "Nov 2025",
          drawerLabel: "Fragmento",
          isVerse: true,
          abstract: "Bailas cn migo,\nen mis neuronas, en mis células,\npero abandonas ante el dolor,\nante la muerte,\ntu también buscas sobrevivir,\noh sapientia.",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2025/11/esqueleto-de-perra-muerta.html"
            }
          ]
        },
        {
          id: "L6",
          title: "Robert Low",
          context: "Narrativa / Apuntes",
          venue: "Nov 2025",
          drawerLabel: "Fragmento",
          abstract: "Apuntes narrativos y fragmentos sobre tecnología, tiempo invertido, realidad sintética y el título «Polis Eutanasia».",
          links: [
            {
              label: "Leer completo",
              url: "https://rzyo7.blogspot.com/2025/11/robert-low.html"
            }
          ]
        }
      ]
    }
  ],

  contactPage: {
    title: "Acerca y Contacto",
    subtitle: "Perfil, canales de contacto y licencia",
    contactRows: [
      {
        channel: "Blog personal",
        detail: "Archivo principal de textos académicos y literarios",
        actionLabel: "rzyo7.blogspot.com",
        url: "https://rzyo7.blogspot.com/"
      },
      {
        channel: "Perfil de autor",
        detail: "Perfil público en Blogger (activo desde febrero de 2021)",
        actionLabel: "Ver perfil",
        url: "https://www.blogger.com/profile/17751734631479129377"
      },
      {
        channel: "Provincia de Cristo Rey",
        detail: "Directorio de profesos temporales — Congregación de la Pasión",
        actionLabel: "pasionistasreg.com",
        url: "https://www.pasionistasreg.com/profesos-temporales"
      },
      {
        channel: "ORCID",
        detail: "Identificador persistente de autor y registro académico",
        actionLabel: "0009-0005-8161-5166",
        url: "https://orcid.org/0009-0005-8161-5166"
      },
      {
        channel: "GitHub",
        detail: "Repositorios, skills y software libre (Sin medida 3D, Cinco Llagas 3D, Tēzcatl Hermenéutico, Devocionario Pasionista, Ollin Desktop)",
        actionLabel: "github.com/gmhh801",
        url: "https://github.com/gmhh801"
      },
      {
        channel: "Correo electrónico",
        detail: "Consultas, colaboraciones o mensajes directos",
        actionLabel: "geovanihernandez@proton.me",
        url: "mailto:geovanihernandez@proton.me"
      }
    ],
    topicsRows: [
      {
        area: "Vida religiosa y espiritualidad",
        detail: "Formación pasionista, crónicas comunitarias y difusión de fuentes de San Pablo de la Cruz",
        place: "Congregación de la Pasión · Prov. Cristo Rey"
      },
      {
        area: "Filosofía",
        detail: "Estudios filosóficos, fenomenología, hermenéutica e historia de las ideas",
        place: "Instituto Superior Pedro Francisco Bonó · RD"
      },
      {
        area: "Bibliotecología",
        detail: "Catalogación (RCAA2 / MARC 21), diseño de servicios bibliotecarios y referencia digital",
        place: "FFyL · UNAM"
      },
      {
        area: "Humanidades digitales e IA abierta",
        detail: "Diseño de metodologías abiertas (Agent Skills), edición digital y software libre asistido por IA",
        place: "Rust · Web / Android · Markdown / Git"
      },
      {
        area: "Estudios de la información y escritura",
        detail: "Organización del conocimiento, brecha digital, ediciones digitales, ensayo y poesía",
        place: "2021 – 2027"
      }
    ],
    licenseNoteHtml: "Los trabajos académicos, ensayos y materiales informativos publicados en <em>Cuaderno de Geovani Misael Hernández</em> se distribuyen bajo una <a href=\"https://creativecommons.org/licenses/by-sa/4.0/deed.es\" target=\"_blank\" rel=\"noopener\">Licencia Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)</a>. <strong>Excepción:</strong> los textos de poesía y escritura literaria quedan reservados bajo © Geovani Misael Hernández — Todos los derechos reservados."
  }
};
