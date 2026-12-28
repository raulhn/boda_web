import { useCallback, useEffect, useState } from 'react';

// `peticion` must be stable (module function or useCallback) to avoid reloading on every render
export function useDatos(peticion, inicial) {
  const [datos, setDatos] = useState(inicial);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vigente = true;
    peticion().then(
      (resultado) => { if (vigente) { setDatos(resultado); setError(null); } },
      (fallo) => { if (vigente) setError(fallo); },
    );
    return () => { vigente = false; };
  }, [peticion, version]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { datos, error, recargar };
}
