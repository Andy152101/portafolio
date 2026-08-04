import { useEffect, useState } from 'react'

/**
 * LA SONDA
 *
 * Una plomada que baja mientras lees. Cada marca es una sección; la que estás
 * mirando se ilumina y muestra su nombre.
 *
 * Por qué esto y no una barra de progreso: una sonda mide profundidad soltando
 * un peso hasta que toca fondo. Es el gesto que hacen tus dos proyectos —
 * medir algo y leer el resultado sin adornarlo — y encaja con la metáfora
 * marina de Atlas sin repetirla.
 *
 * Es decorativa en el sentido estricto de que la navegación funciona sin ella,
 * pero cada marca es un enlace real y accesible por teclado. Se oculta por
 * debajo de 1180px: en pantallas estrechas robaría espacio al contenido.
 */
export default function Sonda({ secciones, idioma, etiqueta }) {
  const [activa, setActiva] = useState(secciones[0].id)
  const [progreso, setProgreso] = useState(0)

  // Sección visible. Se usa el observador en vez de calcular posiciones a
  // mano: sobrevive a cambios de altura por el selector de idioma.
  useEffect(() => {
    const nodos = secciones
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)

    if (nodos.length === 0) return

    const observador = new IntersectionObserver(
      (entradas) => {
        const visibles = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visibles[0]) setActiva(visibles[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    nodos.forEach((n) => observador.observe(n))
    return () => observador.disconnect()
  }, [secciones])

  // Posición de la plomada: cuánto se ha recorrido del documento.
  useEffect(() => {
    let pendiente = false

    const actualizar = () => {
      pendiente = false
      const alcance =
        document.documentElement.scrollHeight - window.innerHeight
      setProgreso(alcance > 0 ? Math.min(1, window.scrollY / alcance) : 0)
    }

    const alDesplazar = () => {
      if (pendiente) return
      pendiente = true
      requestAnimationFrame(actualizar)
    }

    actualizar()
    window.addEventListener('scroll', alDesplazar, { passive: true })
    window.addEventListener('resize', alDesplazar)
    return () => {
      window.removeEventListener('scroll', alDesplazar)
      window.removeEventListener('resize', alDesplazar)
    }
  }, [])

  return (
    <nav className="sonda" aria-label={etiqueta}>
      <span className="sonda__linea" aria-hidden="true" />

      {secciones.map((s, i) => {
        const posicion = (i / (secciones.length - 1)) * 100
        return (
          <span
            key={s.id}
            className="sonda__marca"
            style={{ top: `${posicion}%` }}
            data-activa={activa === s.id}
          >
            <span className="sonda__tic" aria-hidden="true" />
            <a
              className="sonda__etiqueta"
              href={`#${s.id}`}
              aria-current={activa === s.id ? 'true' : undefined}
            >
              {s[idioma]}
            </a>
          </span>
        )
      })}

      <span
        className="sonda__plomada"
        style={{ top: `${progreso * 100}%` }}
        aria-hidden="true"
      />
    </nav>
  )
}