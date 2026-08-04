import { useCallback, useEffect, useState } from 'react'

/**
 * CARRUSEL DE CAPTURAS
 *
 * Una imagen a la vez. Antes las cuatro capturas de un proyecto se mostraban
 * en cuadrícula y el resultado era ruidoso: cuatro paletas distintas juntas
 * competían entre sí y, al quedar pegadas a la ficha anterior, parecía que
 * pertenecían a ese otro proyecto.
 *
 * Sin reproducción automática, a propósito. Un carrusel que avanza solo obliga
 * a esperar a que vuelva la imagen que interesaba, y en un portafolio eso es
 * justo lo contrario de lo que quiere quien mira.
 *
 * El contenedor se adapta a la altura de cada captura, así que no hay que
 * recortarlas todas a la misma proporción. A cambio, el carrusel da un salto
 * de altura al cambiar de imagen.
 *
 * Accesible: los puntos y las flechas son botones reales, funciona con las
 * flechas del teclado y el pie es `aria-live` para que un lector de pantalla
 * anuncie el cambio.
 */
export default function Carrusel({ imagenes, textos }) {
  const [actual, setActual] = useState(0)
  const total = imagenes.length

  const ir = useCallback(
    (indice) => setActual(((indice % total) + total) % total),
    [total]
  )

  const alTeclado = useCallback(
    (evento) => {
      if (evento.key === 'ArrowLeft') {
        evento.preventDefault()
        ir(actual - 1)
      } else if (evento.key === 'ArrowRight') {
        evento.preventDefault()
        ir(actual + 1)
      }
    },
    [actual, ir]
  )

  // Si cambia el idioma y con él el número de imágenes, no dejar un índice
  // apuntando fuera del array.
  useEffect(() => {
    if (actual > total - 1) setActual(0)
  }, [total, actual])

  if (total === 0) return null

  return (
    <div
      className="carrusel"
      role="group"
      aria-roledescription="carousel"
      aria-label={textos.galeria}
      onKeyDown={alTeclado}
      tabIndex={-1}
    >
      <div className="carrusel__marco">
        {/* Solo se monta la imagen activa. Asi el contenedor toma la altura
            natural de cada captura en vez de imponer una proporcion fija: con
            un marco fijo, las capturas apaisadas y las muy altas no podian
            verse bien las dos a la vez.
            La `key` cambia con el indice para que React remonte el nodo y la
            animacion de entrada se repita en cada paso. */}
        <div className="carrusel__ventana">
          <figure className="carrusel__lamina" key={actual}>
            <img
              src={`/capturas/${imagenes[actual].archivo}`}
              alt={imagenes[actual].alt}
              decoding="async"
              draggable="false"
            />
          </figure>
        </div>
      </div>

      <div className="carrusel__pie">
        {/* aria-live: quien usa lector de pantalla se entera del cambio de
            imagen sin tener que buscarlo. */}
        <p className="carrusel__leyenda" aria-live="polite">
          {imagenes[actual]?.pie}
        </p>

        {total > 1 && (
          <div className="carrusel__controles">
            <span className="carrusel__contador">
              {actual + 1} {textos.de} {total}
            </span>

            {/* Las flechas viven aqui, no encima de la imagen: flotando sobre
                el borde del marco quedaban medio fuera de la ficha, y ademas
                tapaban parte de la captura. */}
            <button
              type="button"
              className="carrusel__flecha"
              onClick={() => ir(actual - 1)}
              aria-label={textos.anterior}
            >
              <span aria-hidden="true">&#8249;</span>
            </button>

            <div className="carrusel__puntos">
              {imagenes.map((img, i) => (
                <button
                  key={img.archivo}
                  type="button"
                  className="carrusel__punto"
                  data-activo={i === actual}
                  aria-label={`${textos.irAImagen} ${i + 1}`}
                  aria-current={i === actual}
                  onClick={() => ir(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="carrusel__flecha"
              onClick={() => ir(actual + 1)}
              aria-label={textos.siguiente}
            >
              <span aria-hidden="true">&#8250;</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}