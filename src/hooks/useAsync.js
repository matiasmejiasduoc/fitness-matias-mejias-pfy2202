import { useEffect, useState } from 'react'

export function useAsync(fn, arg) {
  const [intento, setIntento] = useState(0)
  const [resultado, setResultado] = useState({ clave: null, data: null, error: null })
  const clave = `${arg}|${intento}`

  useEffect(() => {
    let activo = true

    fn(arg)
      .then((data) => {
        if (activo) setResultado({ clave, data, error: null })
      })
      .catch((error) => {
        if (activo) setResultado({ clave, data: null, error })
      })

    return () => {
      activo = false
    }
  }, [fn, arg, clave])

  const actual = resultado.clave === clave

  return {
    data: actual ? resultado.data : null,
    error: actual ? resultado.error : null,
    cargando: !actual,
    recargar: () => setIntento((n) => n + 1),
  }
}
