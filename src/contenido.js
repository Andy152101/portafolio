/**
 * TODO EL TEXTO DEL SITIO VIVE AQUÍ.
 *
 * Es el único archivo que hay que tocar para cambiar contenido. Cada entrada
 * tiene `es` e `en`. Si añades un idioma, añade la clave en los dos sitios y
 * agrégalo a IDIOMAS.
 *
 * CRITERIO DE REDACCIÓN: quien revisa un portafolio le dedica menos de un
 * minuto. Frases cortas, literales, sin metáforas. Cada ficha de proyecto no
 * debería pasar de unas 80 palabras: si hace falta más contexto, para eso está
 * el enlace al proyecto.
 */

export const IDIOMAS = [
  { codigo: 'es', etiqueta: 'ES', nombre: 'Español' },
  { codigo: 'en', etiqueta: 'EN', nombre: 'English' },
]

export const PERSONA = {
  nombre: 'Nayeli Altamar',
  nombreCompleto: 'Nayeli Andrea Altamar Martínez',
  ciudad: { es: 'Barranquilla, Colombia', en: 'Barranquilla, Colombia' },
  correo: 'altamar.naye2104@gmail.com',
  linkedin:
    'https://www.linkedin.com/in/nayeli-altamar-mart%C3%ADnez-77a36a333',
  github: 'https://github.com/Andy152101',
}

export const SECCIONES = [
  { id: 'inicio', es: 'Inicio', en: 'Home' },
  { id: 'proyectos', es: 'Proyectos', en: 'Projects' },
  { id: 'criterio', es: 'Cómo trabajo', en: 'How I work' },
  { id: 'herramientas', es: 'Tecnologías', en: 'Tech stack' },
  { id: 'formacion', es: 'Formación', en: 'Education' },
  { id: 'contacto', es: 'Contacto', en: 'Contact' },
]

export const TEXTOS = {
  es: {
    meta: {
      titulo: 'Nayeli Altamar — Desarrolladora de software',
      descripcion:
        'Desarrolladora full-stack en Barranquilla, Colombia. Java, Spring Boot, React, PostgreSQL, Node.js. Dos aplicaciones web en producción.',
    },

    hero: {
      saludo: 'Desarrolladora de software · Barranquilla, Colombia',
      titular: 'Desarrollo aplicaciones web completas, del backend al frontend.',
      subtitular:
        'Java, Spring Boot, Node.js, React, PostgreSQL y MongoDB. Dos aplicaciones en producción.',
      accionProyectos: 'Ver proyectos',
      accionContacto: 'Contactarme',
    },

    proyectos: {
      titulo: 'Proyectos',
      entradilla: 'Dos aplicaciones web en producción.',
      etiquetaStack: 'Tecnologías',
      etiquetaDecisiones: 'Destacado',
      etiquetaEstado: 'Estado',
      verSitio: 'Ver la aplicación',
      verCodigo: 'Ver el código',
      verEstado: 'Estado del servicio',
      sinRepo: 'Código no público por confidencialidad',
      lista: [
        {
          id: 'atlas',
          nombre: 'Atlas',
          periodo: '2025 — actualidad',
          rol: 'Proyecto propio · desarrollo y despliegue completos',
          resumen:
            'Aplicación de registro emocional que analiza el historial del usuario y le muestra qué se repite. Tres servicios: API en Spring Boot, interfaz en React y análisis en Python.',
          decisiones: [
            {
              titulo: 'Análisis con validación estadística',
              texto:
                'Solo muestra un resultado cuando hay registros suficientes que lo respalden.',
            },
            {
              titulo: 'Sesión con JWT en cookies httpOnly',
              texto: 'Login con correo y contraseña, y con Google vía OAuth2.',
            },
            {
              titulo: 'Automatización con GitHub Actions',
              texto:
                'Notificaciones, cálculo del análisis y respaldo semanal de la base de datos.',
            },
          ],
          stack: [
            'Java 21',
            'Spring Boot',
            'PostgreSQL',
            'Python',
            'React',
            'TypeScript',
            'Docker',
          ],
          estado: '',
          sitio: 'https://atlas-neon-beta.vercel.app/',
          codigo: 'https://github.com/Andy152101/atlas_backend',
          imagenes: [],
          metricas: [
            { valor: '3', etiqueta: 'servicios desplegados' },
            { valor: '92', etiqueta: 'PageSpeed' },
            { valor: '13', etiqueta: 'tablas' },
          ],
        },
        {
          id: 'escuela',
          nombre: 'Escuela de Habilidades y Destrezas',
          periodo: '2025 · 6 meses',
          rol: 'Etapa práctica en Tecnoparque SENA',
          resumen:
            'Plataforma de pruebas de habilidades y destrezas. Normaliza nueve pruebas medidas en unidades distintas a una escala común, y sobre esos valores calcula indicadores de desempeño y recomienda profesiones.',
          decisiones: [
            {
              titulo: 'Normalización a una escala común',
              texto:
                'Segundos, aciertos, errores y puntos traducidos a niveles comparables entre sí.',
            },
            {
              titulo: 'Los indicadores se calculan, no se capturan',
              texto:
                'Salen de los valores ya normalizados, así que dos evaluaciones se miden igual.',
            },
            {
              titulo: 'Datos separados por empresa y por rol',
              texto:
                'Documentos de identidad y resultados de evaluación. Los accesos denegados se registran.',
            },
          ],
          stack: [
            'Node.js',
            'Express',
            'MongoDB',
            'React',
            'JWT',
            'Power BI',
            'Excel y PDF',
          ],
          estado: '',
          sitio: '',
          codigo: '',
          imagenes: [
            {
              archivo: 'escuela-indicadores.png',
              alt: 'Ficha de evaluación con los indicadores de desempeño calculados',
              pie: 'Indicadores calculados sobre los resultados ya normalizados.',
            },
            {
              archivo: 'escuela-profesiones.png',
              alt: 'Listado de profesiones recomendadas según el perfil evaluado',
              pie: 'Profesiones sugeridas según las pruebas con mejor resultado.',
            },
            {
              archivo: 'escuela-prueba.png',
              alt: 'Formulario de captura de resultados con su escala por campo',
              pie: 'Cada valor se normaliza al escribirlo y muestra su nivel.',
            },
            {
              archivo: 'escuela-empresa.png',
              alt: 'Ficha de empresa con su código de acceso',
              pie: 'Cada empresa tiene un código propio para registrar a sus empleados.',
            },
          ],
          metricas: [
            { valor: '9', etiqueta: 'pruebas normalizadas' },
            { valor: '45', etiqueta: 'profesiones' },
            { valor: '3', etiqueta: 'roles' },
          ],
        },
      ],
    },

    criterio: {
      titulo: 'Cómo trabajo',
      entradilla: '',
      lista: [
        {
          titulo: 'Valido antes de mostrar',
          texto:
            'Si no hay datos suficientes, lo digo. Prefiero eso a mostrar una conclusión dudosa.',
        },
        {
          titulo: 'Documento las decisiones',
          texto:
            'En el código y en la documentación del proyecto: arquitectura, API y despliegue.',
        },
        {
          titulo: 'Entrego el proyecto funcionando',
          texto:
            'Despliegue, variables de entorno, tareas programadas y respaldos incluidos.',
        },
      ],
    },

    herramientas: {
      titulo: 'Tecnologías',
      entradilla: 'Usadas en proyectos reales.',
      grupos: [
        {
          nombre: 'Backend',
          items: [
            'Java 21',
            'Spring Boot',
            'Spring Security',
            'Node.js',
            'Express',
            'API REST',
            'JWT',
          ],
        },
        {
          nombre: 'Bases de datos',
          items: ['PostgreSQL', 'MongoDB', 'JPA / Hibernate', 'Mongoose'],
        },
        {
          nombre: 'Frontend',
          items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind', 'CSS'],
        },
        {
          nombre: 'Herramientas',
          items: ['Git', 'Docker', 'GitHub Actions', 'Python', 'Power BI'],
        },
      ],
    },

    formacion: {
      titulo: 'Formación',
      lista: [
        {
          titulo: 'Tecnóloga en Análisis y Desarrollo de Software',
          entidad: 'SENA · 2025',
          nota: '',
        },
        {
          titulo: 'Etapa práctica en Tecnoparque',
          entidad: 'SENA · 2025',
          nota: '',
        },
        {
          titulo: 'Desarrollo web con PHP',
          entidad: 'SENA · Curso · 2025',
          nota: '',
        },
        {
          titulo: 'Desarrollo de aplicaciones Java',
          entidad: 'SENA · Curso · 2025',
          nota: '',
        },
        {
          titulo: 'Técnica en Programación de Software',
          entidad: 'SENA · 2021',
          nota: '',
        },
      ],
    },

    contacto: {
      titulo: 'Contacto',
      texto: 'Busco trabajo como desarrolladora.',
      correo: 'Correo',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      copiar: 'Copiar correo',
      copiado: 'Copiado',
    },

    pie: {
      hecho: 'React y Vite.',
    },

    accesibilidad: {
      cambiarTema: 'Cambiar entre tema claro y oscuro',
      cambiarIdioma: 'Cambiar idioma',
      navegacion: 'Navegación de secciones',
      irAlContenido: 'Ir al contenido',
      galeria: 'Capturas del proyecto',
      anterior: 'Imagen anterior',
      siguiente: 'Imagen siguiente',
      irAImagen: 'Ir a la imagen',
      de: 'de',
    },
  },

  en: {
    meta: {
      titulo: 'Nayeli Altamar — Software developer',
      descripcion:
        'Full-stack developer based in Barranquilla, Colombia. Java, Spring Boot, React, PostgreSQL, Node.js. Two web applications in production.',
    },

    hero: {
      saludo: 'Software developer · Barranquilla, Colombia',
      titular: 'I build complete web applications, from backend to frontend.',
      subtitular:
        'Java, Spring Boot, Node.js, React, PostgreSQL and MongoDB. Two applications in production.',
      accionProyectos: 'View projects',
      accionContacto: 'Get in touch',
    },

    proyectos: {
      titulo: 'Projects',
      entradilla: 'Two web applications in production.',
      etiquetaStack: 'Technologies',
      etiquetaDecisiones: 'Highlights',
      etiquetaEstado: 'Status',
      verSitio: 'View the application',
      verCodigo: 'View the code',
      verEstado: 'Service status',
      sinRepo: 'Code not public — confidentiality agreement',
      lista: [
        {
          id: 'atlas',
          nombre: 'Atlas',
          periodo: '2025 — present',
          rol: 'Personal project · full development and deployment',
          resumen:
            'A mood-tracking application that analyses the user history and shows what recurs. Three services: a Spring Boot API, a React interface and a Python analysis module.',
          decisiones: [
            {
              titulo: 'Analysis with statistical validation',
              texto:
                'It only shows a result when there are enough records to support it.',
            },
            {
              titulo: 'Session with JWT in httpOnly cookies',
              texto: 'Email-and-password login, plus Google login via OAuth2.',
            },
            {
              titulo: 'Automation with GitHub Actions',
              texto:
                'Notifications, the analysis run and a weekly database backup.',
            },
          ],
          stack: [
            'Java 21',
            'Spring Boot',
            'PostgreSQL',
            'Python',
            'React',
            'TypeScript',
            'Docker',
          ],
          estado: '',
          sitio: 'https://atlas-neon-beta.vercel.app/',
          codigo: 'https://github.com/Andy152101/atlas_backend',
          imagenes: [],
          metricas: [
            { valor: '3', etiqueta: 'deployed services' },
            { valor: '92', etiqueta: 'PageSpeed' },
            { valor: '13', etiqueta: 'tables' },
          ],
        },
        {
          id: 'escuela',
          nombre: 'School of Skills and Dexterity',
          periodo: '2025 · 6 months',
          rol: 'Internship at Tecnoparque SENA',
          resumen:
            'A platform for skills and dexterity testing. It normalises nine tests measured in different units onto a common scale, then computes performance indicators and recommends professions.',
          decisiones: [
            {
              titulo: 'Normalisation onto a common scale',
              texto:
                'Seconds, hits, errors and points translated into mutually comparable levels.',
            },
            {
              titulo: 'Indicators are computed, not entered',
              texto:
                'They come from the normalised values, so two assessments are measured the same way.',
            },
            {
              titulo: 'Data separated by company and by role',
              texto:
                'Identity documents and assessment results. Denied access attempts are logged.',
            },
          ],
          stack: [
            'Node.js',
            'Express',
            'MongoDB',
            'React',
            'JWT',
            'Power BI',
            'Excel and PDF',
          ],
          estado: '',
          sitio: '',
          codigo: '',
          imagenes: [
            {
              archivo: 'escuela-indicadores.png',
              alt: 'Assessment record showing the computed performance indicators',
              pie: 'Indicators computed from the already normalised results.',
            },
            {
              archivo: 'escuela-profesiones.png',
              alt: 'List of recommended professions based on the assessed profile',
              pie: 'Professions suggested from the highest-scoring tests.',
            },
            {
              archivo: 'escuela-prueba.png',
              alt: 'Results capture form showing a scale for each field',
              pie: 'Each value is normalised as it is typed and shows its level.',
            },
            {
              archivo: 'escuela-empresa.png',
              alt: 'Company record showing its access code',
              pie: 'Each company has its own code for registering employees.',
            },
          ],
          metricas: [
            { valor: '9', etiqueta: 'normalised tests' },
            { valor: '45', etiqueta: 'professions' },
            { valor: '3', etiqueta: 'roles' },
          ],
        },
      ],
    },

    criterio: {
      titulo: 'How I work',
      entradilla: '',
      lista: [
        {
          titulo: 'I validate before displaying',
          texto:
            'If the data is not enough, I say so rather than show a doubtful conclusion.',
        },
        {
          titulo: 'I document decisions',
          texto:
            'In the code and in the project documentation: architecture, API and deployment.',
        },
        {
          titulo: 'I deliver the project running',
          texto:
            'Deployment, environment variables, scheduled jobs and backups included.',
        },
      ],
    },

    herramientas: {
      titulo: 'Tech stack',
      entradilla: 'Used on real projects.',
      grupos: [
        {
          nombre: 'Backend',
          items: [
            'Java 21',
            'Spring Boot',
            'Spring Security',
            'Node.js',
            'Express',
            'REST APIs',
            'JWT',
          ],
        },
        {
          nombre: 'Databases',
          items: ['PostgreSQL', 'MongoDB', 'JPA / Hibernate', 'Mongoose'],
        },
        {
          nombre: 'Frontend',
          items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind', 'CSS'],
        },
        {
          nombre: 'Tools',
          items: ['Git', 'Docker', 'GitHub Actions', 'Python', 'Power BI'],
        },
      ],
    },

    formacion: {
      titulo: 'Education',
      lista: [
        {
          titulo: 'Technologist in Software Analysis and Development',
          entidad: 'SENA · 2025',
          nota: '',
        },
        {
          titulo: 'Internship at Tecnoparque',
          entidad: 'SENA · 2025',
          nota: '',
        },
        {
          titulo: 'Web development with PHP',
          entidad: 'SENA · Course · 2025',
          nota: '',
        },
        {
          titulo: 'Java application development',
          entidad: 'SENA · Course · 2025',
          nota: '',
        },
        {
          titulo: 'Technician in Software Programming',
          entidad: 'SENA · 2021',
          nota: '',
        },
      ],
    },

    contacto: {
      titulo: 'Contact',
      texto: 'I am looking for a developer role.',
      correo: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      copiar: 'Copy email',
      copiado: 'Copied',
    },

    pie: {
      hecho: 'React and Vite.',
    },

    accesibilidad: {
      cambiarTema: 'Switch between light and dark theme',
      cambiarIdioma: 'Change language',
      navegacion: 'Section navigation',
      irAlContenido: 'Skip to content',
      galeria: 'Project screenshots',
      anterior: 'Previous image',
      siguiente: 'Next image',
      irAImagen: 'Go to image',
      de: 'of',
    },
  },
}