import { useCallback, useEffect, useRef, useState } from 'react'
import { IDIOMAS, PERSONA, SECCIONES, TEXTOS } from './contenido'
import Sonda from './Sonda'
import Carrusel from './Carrusel'

/* ------------------------------------------------------------------------ */
/* Preferencias: idioma y tema                                              */
/* ------------------------------------------------------------------------ */

function idiomaInicial() {
  const guardado = localStorage.getItem('idioma')
  if (guardado && TEXTOS[guardado]) return guardado
  const navegador = navigator.language?.slice(0, 2)
  return TEXTOS[navegador] ? navegador : 'es'
}

function temaInicial() {
  const guardado = localStorage.getItem('tema')
  if (guardado === 'claro' || guardado === 'oscuro') return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'oscuro'
    : 'claro'
}

function Aparece({ children, retraso = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    )
    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="aparece"
      data-visible={visible}
      style={{ transitionDelay: `${retraso}ms` }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------------ */
/* Portada                                                                   */
/* ------------------------------------------------------------------------ */

function Portada({ t }) {
  return (
    <section id="inicio" className="portada">
      <div className="envoltura">
        <p className="portada__saludo">{t.hero.saludo}</p>
        <h1 className="portada__titular">{t.hero.titular}</h1>
        <p className="portada__subtitular">{t.hero.subtitular}</p>
        <div className="portada__acciones">
          <a className="boton boton--principal" href="#proyectos">
            {t.hero.accionProyectos}
          </a>
          <a className="boton boton--secundario" href="#contacto">
            {t.hero.accionContacto}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* Proyectos — la seccion que carga el peso del portafolio                   */
/* ------------------------------------------------------------------------ */

function Proyecto({ proyecto, indice, t, textosAcc }) {
  const numero = String(indice + 1).padStart(2, '0')

  return (
    <article className="proyecto">
      {/* El encabezado va ANTES de las capturas. Con las imagenes arriba del
          todo, las de un proyecto quedaban pegadas a la ficha anterior y
          parecia que pertenecian a ese otro proyecto. */}
      <header className="proyecto__encabezado">
        <span className="proyecto__numero" aria-hidden="true">
          {numero}
        </span>
        <div>
          <h3 className="proyecto__nombre">{proyecto.nombre}</h3>
          <p className="proyecto__rol">{proyecto.rol}</p>
        </div>
        <span className="proyecto__periodo">{proyecto.periodo}</span>
      </header>

      {proyecto.imagenes?.length > 0 && (
        <Carrusel imagenes={proyecto.imagenes} textos={textosAcc} />
      )}

      <div className="proyecto__cuerpo">
        {/* Columna izquierda: datos duros */}
        <div className="proyecto__meta">
          {proyecto.metricas.length > 0 && (
            <dl className="metricas">
              {proyecto.metricas.map((m) => (
                <div className="metrica" key={m.etiqueta}>
                  <dt className="metrica__valor">{m.valor}</dt>
                  <dd className="metrica__etiqueta">{m.etiqueta}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="proyecto__stack">
            <span className="bloque__etiqueta">{t.proyectos.etiquetaStack}</span>
            {proyecto.stack.join(' · ')}
          </p>
        </div>

        {/* Columna derecha: que es y que decidiste */}
        <div className="proyecto__contenido">
          <p className="proyecto__resumen">{proyecto.resumen}</p>

          <p className="bloque__etiqueta">{t.proyectos.etiquetaDecisiones}</p>
          <ul className="decisiones">
            {proyecto.decisiones.map((d) => (
              <li key={d.titulo}>
                <strong>{d.titulo}</strong>
                <span>{d.texto}</span>
              </li>
            ))}
          </ul>

          <div className="proyecto__enlaces">
            {proyecto.sitio && (
              <a
                className="boton boton--principal"
                href={proyecto.sitio}
                target="_blank"
                rel="noreferrer"
              >
                {t.proyectos.verSitio}
              </a>
            )}
            {proyecto.codigo ? (
              <a
                className="boton boton--secundario"
                href={proyecto.codigo}
                target="_blank"
                rel="noreferrer"
              >
                {t.proyectos.verCodigo}
              </a>
            ) : (
              <span className="enlace-nota">{t.proyectos.sinRepo}</span>
            )}
            {proyecto.estado && (
              <a
                className="boton boton--secundario"
                href={proyecto.estado}
                target="_blank"
                rel="noreferrer"
              >
                {t.proyectos.verEstado}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function Proyectos({ t }) {
  return (
    <section id="proyectos" className="seccion seccion--proyectos">
      <div className="envoltura">
        <h2 className="seccion__titulo">{t.proyectos.titulo}</h2>
        <p className="seccion__entradilla">{t.proyectos.entradilla}</p>
      </div>
      <div className="envoltura proyectos">
        {t.proyectos.lista.map((p, i) => (
          <Aparece key={p.id}>
            <Proyecto proyecto={p} indice={i} t={t} textosAcc={t.accesibilidad} />
          </Aparece>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* Criterio — numerales grandes, medida ancha                                */
/* ------------------------------------------------------------------------ */

function Criterio({ t }) {
  return (
    <section id="criterio" className="seccion seccion--criterio">
      <div className="envoltura">
        <h2 className="seccion__titulo">{t.criterio.titulo}</h2>
        <p className="seccion__entradilla">{t.criterio.entradilla}</p>
        <ol className="criterios">
          {t.criterio.lista.map((c, i) => (
            <li key={c.titulo}>
              <Aparece retraso={i * 90}>
                <div className="criterio">
                  <span className="criterio__numero" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="criterio__titulo">{c.titulo}</h3>
                  <p className="criterio__texto">{c.texto}</p>
                </div>
              </Aparece>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* Herramientas y formacion                                                  */
/* ------------------------------------------------------------------------ */

function Herramientas({ t }) {
  return (
    <section id="herramientas" className="seccion">
      <div className="envoltura">
        <h2 className="seccion__titulo">{t.herramientas.titulo}</h2>
        <p className="seccion__entradilla">{t.herramientas.entradilla}</p>
        <div className="grupos">
          {t.herramientas.grupos.map((g) => (
            <div className="grupo" key={g.nombre}>
              <p className="grupo__nombre">{g.nombre}</p>
              <p className="grupo__items">{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Formacion({ t }) {
  return (
    <section id="formacion" className="seccion seccion--alterna">
      <div className="envoltura">
        <h2 className="seccion__titulo">{t.formacion.titulo}</h2>
        <div className="formacion">
          {t.formacion.lista.map((f) => (
            <div className="formacion__item" key={f.titulo}>
              <span className="formacion__titulo">{f.titulo}</span>
              <span className="formacion__entidad">{f.entidad}</span>
              {f.nota && <p className="formacion__nota">{f.nota}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* Contacto                                                                  */
/* ------------------------------------------------------------------------ */

function Contacto({ t }) {
  const [copiado, setCopiado] = useState(false)

  const copiar = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PERSONA.correo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    } catch {
      // Sin portapapeles: el enlace de correo sigue funcionando.
    }
  }, [])

  return (
    <section id="contacto" className="seccion seccion--contacto">
      <div className="envoltura">
        <h2 className="contacto__titulo">{t.contacto.titulo}</h2>
        <p className="contacto__texto">{t.contacto.texto}</p>
        <div className="contacto__enlaces">
          <a className="boton boton--principal" href={`mailto:${PERSONA.correo}`}>
            {PERSONA.correo}
          </a>
          <button type="button" className="boton boton--secundario" onClick={copiar}>
            {copiado ? t.contacto.copiado : t.contacto.copiar}
          </button>
          <a
            className="boton boton--secundario"
            href={PERSONA.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            {t.contacto.linkedin}
          </a>
          <a
            className="boton boton--secundario"
            href={PERSONA.github}
            target="_blank"
            rel="noreferrer"
          >
            {t.contacto.github}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------ */
/* App                                                                       */
/* ------------------------------------------------------------------------ */

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial)
  const [tema, setTema] = useState(temaInicial)

  const t = TEXTOS[idioma]

  useEffect(() => {
    document.documentElement.lang = idioma
    document.title = t.meta.titulo
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.descripcion)
    localStorage.setItem('idioma', idioma)
  }, [idioma, t])

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem('tema', tema)
  }, [tema])

  return (
    <>
      <a className="saltar" href="#inicio">
        {t.accesibilidad.irAlContenido}
      </a>

      <header className="barra">
        <div className="envoltura barra__interior">
          <a className="barra__marca" href="#inicio">
            {PERSONA.nombre}
          </a>

          <div className="barra__controles">
            <div
              className="selector-idioma"
              role="group"
              aria-label={t.accesibilidad.cambiarIdioma}
            >
              {IDIOMAS.map((i) => (
                <button
                  key={i.codigo}
                  type="button"
                  lang={i.codigo}
                  aria-current={idioma === i.codigo}
                  onClick={() => setIdioma(i.codigo)}
                >
                  {i.etiqueta}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="boton-icono"
              aria-label={t.accesibilidad.cambiarTema}
              aria-pressed={tema === 'oscuro'}
              onClick={() => setTema(tema === 'claro' ? 'oscuro' : 'claro')}
            >
              {tema === 'claro' ? 'Oscuro' : 'Claro'}
            </button>
          </div>
        </div>
      </header>

      <Sonda
        secciones={SECCIONES}
        idioma={idioma}
        etiqueta={t.accesibilidad.navegacion}
      />

      <main>
        <Portada t={t} />
        <Proyectos t={t} />
        <Criterio t={t} />
        <Herramientas t={t} />
        <Formacion t={t} />
        <Contacto t={t} />
      </main>

      <footer>
        <div className="envoltura pie">
          <span>
            © {new Date().getFullYear()} {PERSONA.nombreCompleto}
          </span>
          <span>{t.pie.hecho}</span>
        </div>
      </footer>
    </>
  )
}